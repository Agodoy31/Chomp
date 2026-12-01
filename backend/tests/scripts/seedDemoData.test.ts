import { describe, it, expect, beforeAll, afterEach, afterAll } from '@jest/globals';
import argon2 from 'argon2';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Club } from '../../src/clubs/model/clubModel';
import { Membership } from '../../src/clubs/model/membershipModel';
import { Conversation, ConversationType } from '../../src/messaging/models/Conversation';
import {
  ConversationParticipant,
  ParticipantPermission,
} from '../../src/messaging/models/ConversationParticipant';
import { Message } from '../../src/messaging/models/Message';
import { getUserConversations } from '../../src/messaging/services/conversation.service';
import { User } from '../../src/user/models/User';
import { seedDemoData, type DemoSeedSummary } from '../../src/scripts/seedDemoData';

describe('seedDemoData', () => {
  let replSet: MongoMemoryReplSet;
  let mongoUri: string;

  beforeAll(async () => {
    replSet = await MongoMemoryReplSet.create({
      replSet: {
        count: 1,
        storageEngine: 'wiredTiger',
      },
    });
    mongoUri = replSet.getUri();
    await mongoose.connect(mongoUri);
  }, 60000);

  afterEach(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
    const collections = mongoose.connection.collections;
    await Promise.all(Object.values(collections).map((collection) => collection.deleteMany({})));
  });

  afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.dropDatabase();
      await mongoose.connection.close();
    }
    await replSet.stop();
  });

  it('seeds all 20 users, 24 clubs, 101 memberships, 57 conversations, 268 participants, and 662 messages', async () => {
    const summary: DemoSeedSummary = await seedDemoData(mongoUri);

    expect(summary).toEqual({
      users: 20,
      approvedClubs: 20,
      pendingClubs: 4,
      memberships: 101,
      channels: 47,
      groupChats: 4,
      directMessages: 6,
      participants: 268,
      messages: 662,
      totalRecords: 1132,
    });

    expect(await User.countDocuments()).toBe(20);
    expect(await Club.countDocuments({ status: 'APPROVED' })).toBe(20);
    expect(await Club.countDocuments({ status: 'PENDING' })).toBe(4);
    expect(await Membership.countDocuments({ status: 'ACTIVE' })).toBe(101);
    expect(await Conversation.countDocuments({ type: ConversationType.CHANNEL })).toBe(47);
    expect(await Conversation.countDocuments({ type: ConversationType.GROUP })).toBe(4);
    expect(await Conversation.countDocuments({ type: ConversationType.DIRECT })).toBe(6);
    expect(await ConversationParticipant.countDocuments()).toBe(268);
    expect(await Message.countDocuments()).toBe(662);
  });

  it('sets Gators2026 password hash, single admin flag, and student bios', async () => {
    await seedDemoData(mongoUri);

    const admins = await User.find({ isAdmin: true }).lean();
    expect(admins).toHaveLength(1);
    expect(admins[0].email).toBe('michael.capelli@ufl.edu');

    const sampleUsers = await User.find({
      email: { $in: ['andres.godoy@ufl.edu', 'mpatel@ufl.edu', 'lucas.pereira@ufl.edu'] },
    })
      .select('+hashedPassword')
      .lean();
    expect(sampleUsers).toHaveLength(3);

    for (const user of sampleUsers) {
      expect(await argon2.verify(user.hashedPassword, 'Gators2026')).toBe(true);
    }

    const maya = sampleUsers.find((u) => u.email === 'mpatel@ufl.edu');
    expect(maya?.bio).toBe('Currently living in the Marston basement until finals are over.');
  });

  it('leaves pending clubs with zero memberships and zero channels and enforces meeting time limits', async () => {
    await seedDemoData(mongoUri);

    const clubs = await Club.find().lean();
    for (const club of clubs) {
      expect(club.proposerId).toBeDefined();
      expect(club.meeting?.time).toBeDefined();
      expect((club.meeting?.time ?? '').length).toBeLessThanOrEqual(8);
    }

    const pendingClubs = clubs.filter((club) => club.status === 'PENDING');
    expect(pendingClubs.map((c) => c.name).sort()).toEqual([
      'Gainesville Stray Cat Appreciation Society',
      'Gator Lo-Fi & Vinyl Listening Club',
      'Midnight Reitz Bowling League',
      'UF Quantum Computing Interest Group',
    ]);

    const pendingIds = pendingClubs.map((club) => club._id);
    expect(await Membership.countDocuments({ clubId: { $in: pendingIds } })).toBe(0);
    expect(await Conversation.countDocuments({ clubId: { $in: pendingIds } })).toBe(0);
  });

  it('grants MODERATE to club officers and WRITE to club members and uses sorted dmPairKeys', async () => {
    await seedDemoData(mongoUri);

    const gsec = await Club.findOne({ name: 'Gator Software Engineering Club' }).lean();
    expect(gsec).not.toBeNull();

    const gsecChannels = await Conversation.find({
      clubId: gsec?._id,
      type: ConversationType.CHANNEL,
    }).lean();
    expect(gsecChannels.map((c) => c.title ?? '').sort((a, b) => a.localeCompare(b))).toEqual([
      'General',
      'Interview Prep',
      'Projects',
    ]);

    const officerMembership = await Membership.findOne({ clubId: gsec?._id, role: 'OFFICER' }).lean();
    const memberMemberships = await Membership.find({ clubId: gsec?._id, role: 'MEMBER' }).lean();
    expect(memberMemberships).toHaveLength(5);

    const generalChannel = gsecChannels.find((c) => c.title === 'General');
    const officerSeat = await ConversationParticipant.findOne({
      conversationId: generalChannel?._id,
      userId: officerMembership?.userId,
    }).lean();
    expect(officerSeat?.permission).toBe(ParticipantPermission.MODERATE);

    const memberSeats = await ConversationParticipant.find({
      conversationId: generalChannel?._id,
      userId: { $in: memberMemberships.map((m) => m.userId) },
    }).lean();
    expect(memberSeats).toHaveLength(5);
    for (const seat of memberSeats) {
      expect(seat.permission).toBe(ParticipantPermission.WRITE);
    }

    const dms = await Conversation.find({ type: ConversationType.DIRECT }).lean();
    expect(dms).toHaveLength(6);
    for (const dm of dms) {
      const dmParticipants = await ConversationParticipant.find({ conversationId: dm._id }).lean();
      expect(dmParticipants).toHaveLength(2);
      const expectedKey = dmParticipants.map((p) => p.userId.toString()).sort().join(':');
      expect(dm.dmPairKey).toBe(expectedKey);
    }
  });

  it('verifies every seeded message sender is a participant and club member with announcements in General', async () => {
    await seedDemoData(mongoUri);

    const [conversations, participants, memberships, messages] = await Promise.all([
      Conversation.find().lean(),
      ConversationParticipant.find().lean(),
      Membership.find({ status: 'ACTIVE' }).lean(),
      Message.find().lean(),
    ]);

    const conversationMap = new Map(conversations.map((c) => [c._id.toString(), c]));
    const participantKeys = new Set(
      participants.map((p) => `${p.conversationId.toString()}:${p.userId.toString()}`)
    );
    const membershipKeys = new Set(
      memberships.map((m) => `${m.clubId.toString()}:${m.userId.toString()}`)
    );

    for (const message of messages) {
      const convId = message.conversationId.toString();
      const senderId = message.senderId.toString();
      expect(participantKeys.has(`${convId}:${senderId}`)).toBe(true);
      expect(conversationMap.has(convId)).toBe(true);
    }

    const channelMessages = messages.filter((message) => {
      const conv = conversationMap.get(message.conversationId.toString());
      return conv?.type === ConversationType.CHANNEL;
    });
    for (const message of channelMessages) {
      const conv = conversationMap.get(message.conversationId.toString());
      expect(conv?.clubId).toBeDefined();
      expect(membershipKeys.has(`${conv?.clubId?.toString() ?? ''}:${message.senderId.toString()}`)).toBe(true);
    }

    const gsec = await Club.findOne({ name: 'Gator Software Engineering Club' }).lean();
    const gsecChannels = await Conversation.find({ clubId: gsec?._id }).lean();
    const gsecMessageCount = await Message.countDocuments({
      conversationId: { $in: gsecChannels.map((c) => c._id) },
    });
    expect(gsecMessageCount).toBe(60);

    const announcements = await Message.find({ isAnnouncement: true }).lean();
    expect(announcements.length).toBeGreaterThanOrEqual(20);
    for (const announcement of announcements) {
      const conv = conversationMap.get(announcement.conversationId.toString());
      expect(conv?.type).toBe(ConversationType.CHANNEL);
      expect(conv?.title).toBe('General');
    }
  });

  it('staggers timestamps 2 to 8 minutes per thread and puts Chomp Project Warroom at top of teammate inbox', async () => {
    const beforeSeed = Date.now();
    await seedDemoData(mongoUri);

    const conversations = await Conversation.find().lean();
    const threeDaysMs = 3 * 24 * 60 * 60 * 1000;

    for (const conv of conversations) {
      const threadMessages = await Message.find({ conversationId: conv._id })
        .sort({ createdAt: 1, _id: 1 })
        .lean();
      expect(threadMessages.length).toBeGreaterThan(0);

      for (const message of threadMessages) {
        const msgTime = message.createdAt.getTime();
        expect(msgTime).toBeGreaterThanOrEqual(beforeSeed - threeDaysMs - 60000);
        expect(msgTime).toBeLessThanOrEqual(Date.now() + 5000);
      }

      for (let i = 1; i < threadMessages.length; i++) {
        const gapMs =
          threadMessages[i].createdAt.getTime() - threadMessages[i - 1].createdAt.getTime();
        expect(gapMs).toBeGreaterThanOrEqual(2 * 60 * 1000);
        expect(gapMs).toBeLessThanOrEqual(8 * 60 * 1000);
      }
    }

    const teammates = await User.find({
      email: {
        $in: [
          'andres.godoy@ufl.edu',
          'alejandrojimenez@ufl.edu',
          'spierrelouis@ufl.edu',
          'michael.capelli@ufl.edu',
        ],
      },
    }).lean();

    for (const teammate of teammates) {
      const feed = await getUserConversations(teammate._id);
      expect(feed.length).toBeGreaterThan(0);
      expect(feed[0].displayName).toBe('Chomp Project Warroom');
      expect(feed[0].lastMessage?.text).toContain('keyboard');
    }
  });

  it('opens and closes its own mongoose connection only when disconnected', async () => {
    expect(mongoose.connection.readyState).toBe(1);
    await seedDemoData(mongoUri);
    expect(mongoose.connection.readyState).toBe(1);

    await mongoose.disconnect();
    expect(mongoose.connection.readyState).toBe(0);

    await seedDemoData(mongoUri);
    expect(mongoose.connection.readyState).toBe(0);
  });
});
