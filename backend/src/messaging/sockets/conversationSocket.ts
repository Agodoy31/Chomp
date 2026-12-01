import mongoose from 'mongoose';
import type { Socket } from 'socket.io';
import { Conversation, ConversationType } from '../models/Conversation';
import { ConversationParticipant } from '../models/ConversationParticipant';
import { User } from '../../user/models/User';
import { getConversationRoom } from '../../socket/rooms';

function isValidPayload(payload: unknown): payload is { conversationId: string } {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    !Array.isArray(payload) &&
    'conversationId' in payload &&
    typeof payload.conversationId === 'string' &&
    mongoose.isObjectIdOrHexString(payload.conversationId)
  );
}

export function registerConversationSocketHandlers(socket: Socket): void {
  socket.on('chat:join_room', async (payload: unknown, ack?: unknown) => {
    if (typeof ack !== 'function') {
      return;
    }

    if (!isValidPayload(payload)) {
      ack({
        ok: false,
        code: 'ERR_VALIDATION_FAILED',
        message: 'Valid conversationId is required',
      });
      return;
    }

    const userId = socket.request.session?.userId;
    if (typeof userId !== 'string' || !mongoose.isObjectIdOrHexString(userId)) {
      ack({
        ok: false,
        code: 'ERR_AUTHENTICATION_REQUIRED',
        message: 'Authentication required',
      });
      return;
    }

    let conversation: { type: ConversationType } | null;
    let participantExists: unknown;
    let isPlatformAdmin = false;
    try {
      [conversation, participantExists] = await Promise.all([
        Conversation.findOne({
          _id: payload.conversationId,
          deleted: false,
        })
          .select('type')
          .lean()
          .exec(),
        ConversationParticipant.exists({
          conversationId: payload.conversationId,
          userId,
        }),
      ]);

      if (
        conversation &&
        !participantExists &&
        conversation.type === ConversationType.CHANNEL
      ) {
        isPlatformAdmin = Boolean(await User.exists({ _id: userId, isAdmin: true }));
      }
    } catch {
      ack({
        ok: false,
        code: 'ERR_INTERNAL',
        message: 'An unexpected error occurred',
      });
      return;
    }

    if (!conversation || (!participantExists && !isPlatformAdmin)) {
      ack({
        ok: false,
        code: 'ERR_CONVERSATION_NOT_FOUND',
        message: 'Conversation not found',
      });
      return;
    }

    try {
      await socket.join(getConversationRoom(payload.conversationId));
    } catch {
      ack({
        ok: false,
        code: 'ERR_INTERNAL',
        message: 'An unexpected error occurred',
      });
      return;
    }

    ack({
      ok: true,
      conversationId: payload.conversationId,
    });
  });

  socket.on('chat:leave_room', async (payload: unknown, ack?: unknown) => {
    if (!isValidPayload(payload)) {
      if (typeof ack === 'function') {
        ack({
          ok: false,
          code: 'ERR_VALIDATION_FAILED',
          message: 'Valid conversationId is required',
        });
      }
      return;
    }

    try {
      await socket.leave(getConversationRoom(payload.conversationId));
    } catch (error) {
      console.error('Failed to leave conversation room:', error);
      return;
    }

    if (typeof ack === 'function') {
      ack({
        ok: true,
        conversationId: payload.conversationId,
      });
    }
  });
}
