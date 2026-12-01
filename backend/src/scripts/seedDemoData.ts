import argon2 from 'argon2';
import mongoose, { Types } from 'mongoose';
import { Club } from '../clubs/model/clubModel';
import { Membership } from '../clubs/model/membershipModel';
import { Conversation, ConversationType } from '../messaging/models/Conversation';
import {
  ConversationParticipant,
  ParticipantPermission,
} from '../messaging/models/ConversationParticipant';
import { Message } from '../messaging/models/Message';
import { User } from '../user/models/User';
import {
  DEMO_CLUBS,
  DEMO_DIRECT_MESSAGES,
  DEMO_GROUP_CHATS,
  DEMO_USERS,
  type SeedMessageSpec,
} from './demoSeedFixture';

export interface DemoSeedSummary {
  users: number;
  approvedClubs: number;
  pendingClubs: number;
  memberships: number;
  channels: number;
  groupChats: number;
  directMessages: number;
  participants: number;
  messages: number;
  totalRecords: number;
}

const MINUTE_MS = 60 * 1000;

function requireUserId(userIdByEmail: Map<string, Types.ObjectId>, email: string): Types.ObjectId {
  const userId = userIdByEmail.get(email);
  if (!userId) {
    throw new Error(`Unknown user email in demo fixture: ${email}`);
  }
  return userId;
}

function buildThreadTimestamps(
  messageCount: number,
  endTimeMs: number,
  threadIndex: number
): Date[] {
  const timestamps: Date[] = [];
  let cursor = endTimeMs;
  for (let i = messageCount - 1; i >= 0; i--) {
    timestamps.push(new Date(cursor));
    if (i > 0) {
      const gapMinutes = 2 + ((threadIndex + i) % 6);
      cursor -= gapMinutes * MINUTE_MS;
    }
  }
  timestamps.reverse();
  return timestamps;
}

function appendThreadMessages(
  target: Array<{
    conversationId: Types.ObjectId;
    senderId: Types.ObjectId;
    text: string;
    isAnnouncement: boolean;
    isSystem: boolean;
    createdAt: Date;
    updatedAt: Date;
  }>,
  conversationId: Types.ObjectId,
  allowedParticipantEmails: Set<string>,
  messages: SeedMessageSpec[],
  userIdByEmail: Map<string, Types.ObjectId>,
  endTimeMs: number,
  threadIndex: number
): { firstAt: Date; lastAt: Date } {
  const timestamps = buildThreadTimestamps(messages.length, endTimeMs, threadIndex);
  for (let i = 0; i < messages.length; i++) {
    const spec = messages[i];
    if (!allowedParticipantEmails.has(spec.senderEmail)) {
      throw new Error(
        `Sender ${spec.senderEmail} is not a participant of conversation ${conversationId.toString()}`
      );
    }
    const senderId = requireUserId(userIdByEmail, spec.senderEmail);
    const createdAt = timestamps[i];
    target.push({
      conversationId,
      senderId,
      text: spec.text,
      isAnnouncement: Boolean(spec.isAnnouncement),
      isSystem: false,
      createdAt,
      updatedAt: createdAt,
    });
  }
  return {
    firstAt: timestamps[0],
    lastAt: timestamps[timestamps.length - 1],
  };
}

export async function seedDemoData(mongoUri: string): Promise<DemoSeedSummary> {
  const openedConnection = mongoose.connection.readyState === 0;
  if (openedConnection) {
    await mongoose.connect(mongoUri);
  }

  try {
    await Promise.all([
      User.init(),
      Club.init(),
      Membership.init(),
      Conversation.init(),
      ConversationParticipant.init(),
      Message.init(),
    ]);

    await Promise.all([
      Message.deleteMany({}),
      ConversationParticipant.deleteMany({}),
      Conversation.deleteMany({}),
      Membership.deleteMany({}),
      Club.deleteMany({}),
      User.deleteMany({}),
    ]);

    const hashedPassword = await argon2.hash('Gators2026');
    const createdUsers = await User.insertMany(
      DEMO_USERS.map((user) => ({
        email: user.email,
        hashedPassword,
        firstName: user.firstName,
        lastName: user.lastName,
        bio: user.bio,
        isAdmin: user.isAdmin,
      }))
    );

    const userIdByEmail = new Map<string, Types.ObjectId>();
    for (const user of createdUsers) {
      userIdByEmail.set(user.email, user._id);
    }

    const createdClubs = await Club.insertMany(
      DEMO_CLUBS.map((club) => ({
        name: club.name,
        description: club.description,
        category: club.category,
        meeting: club.meeting,
        proposerId: requireUserId(userIdByEmail, club.proposerEmail),
        status: club.status,
      }))
    );

    const membershipDocs: Array<{
      userId: Types.ObjectId;
      clubId: Types.ObjectId;
      role: 'MEMBER' | 'OFFICER';
      status: 'ACTIVE';
    }> = [];

    const conversationDocs: Array<{
      _id: Types.ObjectId;
      type: ConversationType;
      dmPairKey?: string;
      title?: string;
      clubId?: Types.ObjectId;
      deleted: boolean;
      createdAt: Date;
      updatedAt: Date;
    }> = [];

    const participantDocs: Array<{
      conversationId: Types.ObjectId;
      userId: Types.ObjectId;
      permission: ParticipantPermission;
    }> = [];

    const messageDocs: Array<{
      conversationId: Types.ObjectId;
      senderId: Types.ObjectId;
      text: string;
      isAnnouncement: boolean;
      isSystem: boolean;
      createdAt: Date;
      updatedAt: Date;
    }> = [];

    const nowMs = Date.now();
    let otherThreadCounter = 0;
    const nextOtherThreadEndMs = (): number => {
      const minutesAgo = 35 + otherThreadCounter * 60;
      otherThreadCounter += 1;
      return nowMs - minutesAgo * MINUTE_MS;
    };

    let approvedClubs = 0;
    let pendingClubs = 0;
    let channelsCount = 0;

    for (let clubIdx = 0; clubIdx < DEMO_CLUBS.length; clubIdx++) {
      const clubSpec = DEMO_CLUBS[clubIdx];
      const clubDoc = createdClubs[clubIdx];

      if (clubSpec.status === 'PENDING') {
        pendingClubs += 1;
        continue;
      }

      approvedClubs += 1;
      if (!clubSpec.officerEmail || !clubSpec.memberEmails || !clubSpec.channels) {
        throw new Error(`Approved club ${clubSpec.name} is missing officer, members, or channels`);
      }

      const officerId = requireUserId(userIdByEmail, clubSpec.officerEmail);
      membershipDocs.push({
        userId: officerId,
        clubId: clubDoc._id,
        role: 'OFFICER',
        status: 'ACTIVE',
      });

      const allowedEmails = new Set<string>([clubSpec.officerEmail, ...clubSpec.memberEmails]);
      for (const memberEmail of clubSpec.memberEmails) {
        membershipDocs.push({
          userId: requireUserId(userIdByEmail, memberEmail),
          clubId: clubDoc._id,
          role: 'MEMBER',
          status: 'ACTIVE',
        });
      }

      for (const channelSpec of clubSpec.channels) {
        channelsCount += 1;
        const channelId = new Types.ObjectId();
        const threadIndex = otherThreadCounter;
        const endTimeMs = nextOtherThreadEndMs();
        const { firstAt, lastAt } = appendThreadMessages(
          messageDocs,
          channelId,
          allowedEmails,
          channelSpec.messages,
          userIdByEmail,
          endTimeMs,
          threadIndex
        );

        conversationDocs.push({
          _id: channelId,
          type: ConversationType.CHANNEL,
          title: channelSpec.title,
          clubId: clubDoc._id,
          deleted: false,
          createdAt: firstAt,
          updatedAt: lastAt,
        });

        participantDocs.push({
          conversationId: channelId,
          userId: officerId,
          permission: ParticipantPermission.MODERATE,
        });

        for (const memberEmail of clubSpec.memberEmails) {
          participantDocs.push({
            conversationId: channelId,
            userId: requireUserId(userIdByEmail, memberEmail),
            permission: ParticipantPermission.WRITE,
          });
        }
      }
    }

    for (const groupSpec of DEMO_GROUP_CHATS) {
      const groupId = new Types.ObjectId();
      const allowedEmails = new Set<string>(groupSpec.participantEmails);
      const isWarroom = groupSpec.title === 'Chomp Project Warroom';
      const threadIndex = isWarroom ? 0 : otherThreadCounter;
      const endTimeMs = isWarroom ? nowMs - MINUTE_MS : nextOtherThreadEndMs();

      const { firstAt, lastAt } = appendThreadMessages(
        messageDocs,
        groupId,
        allowedEmails,
        groupSpec.messages,
        userIdByEmail,
        endTimeMs,
        threadIndex
      );

      conversationDocs.push({
        _id: groupId,
        type: ConversationType.GROUP,
        title: groupSpec.title,
        deleted: false,
        createdAt: firstAt,
        updatedAt: lastAt,
      });

      groupSpec.participantEmails.forEach((email, idx) => {
        participantDocs.push({
          conversationId: groupId,
          userId: requireUserId(userIdByEmail, email),
          permission: idx === 0 ? ParticipantPermission.MODERATE : ParticipantPermission.WRITE,
        });
      });
    }

    for (const dmSpec of DEMO_DIRECT_MESSAGES) {
      const dmId = new Types.ObjectId();
      const [emailA, emailB] = dmSpec.participantEmails;
      const userIdA = requireUserId(userIdByEmail, emailA);
      const userIdB = requireUserId(userIdByEmail, emailB);
      const dmPairKey = [userIdA.toString(), userIdB.toString()].sort().join(':');
      const allowedEmails = new Set<string>([emailA, emailB]);

      const threadIndex = otherThreadCounter;
      const endTimeMs = nextOtherThreadEndMs();
      const { firstAt, lastAt } = appendThreadMessages(
        messageDocs,
        dmId,
        allowedEmails,
        dmSpec.messages,
        userIdByEmail,
        endTimeMs,
        threadIndex
      );

      conversationDocs.push({
        _id: dmId,
        type: ConversationType.DIRECT,
        dmPairKey,
        deleted: false,
        createdAt: firstAt,
        updatedAt: lastAt,
      });

      participantDocs.push(
        {
          conversationId: dmId,
          userId: userIdA,
          permission: ParticipantPermission.WRITE,
        },
        {
          conversationId: dmId,
          userId: userIdB,
          permission: ParticipantPermission.WRITE,
        }
      );
    }

    await Membership.insertMany(membershipDocs, { ordered: true });
    await Conversation.insertMany(conversationDocs, { ordered: true });
    await ConversationParticipant.insertMany(participantDocs, { ordered: true });
    await Message.insertMany(messageDocs, { ordered: true });

    const totalRecords =
      createdUsers.length +
      approvedClubs +
      pendingClubs +
      membershipDocs.length +
      conversationDocs.length +
      participantDocs.length +
      messageDocs.length;

    return {
      users: createdUsers.length,
      approvedClubs,
      pendingClubs,
      memberships: membershipDocs.length,
      channels: channelsCount,
      groupChats: DEMO_GROUP_CHATS.length,
      directMessages: DEMO_DIRECT_MESSAGES.length,
      participants: participantDocs.length,
      messages: messageDocs.length,
      totalRecords,
    };
  } finally {
    if (openedConnection) {
      await mongoose.disconnect();
    }
  }
}
