import { EventEmitter } from 'node:events';
import type { GameState } from '@cardquest/shared';

export interface GameSession {
  state: GameState;
  emitter: EventEmitter;
}

const sessions = new Map<string, GameSession>();

export function createSession(state: GameState): GameSession {
  const session: GameSession = { state, emitter: new EventEmitter() };
  sessions.set(state.id, session);
  return session;
}

export function getSession(id: string): GameSession | undefined {
  return sessions.get(id);
}

export function publishState(session: GameSession): void {
  session.emitter.emit('state', session.state);
}
