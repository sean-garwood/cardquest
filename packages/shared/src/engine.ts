import type { GameState } from './types.js';

// Game rules are pinned for later; this module is a placeholder that
// establishes the engine's shape: pure functions taking a GameState and
// an action, returning the next GameState. No I/O, no server/transport
// knowledge, so it stays independently unit-testable.

export interface Action {
  type: string;
  playerId: string;
  payload?: unknown;
}

export function applyAction(_state: GameState, _action: Action): GameState {
  throw new Error('not implemented');
}
