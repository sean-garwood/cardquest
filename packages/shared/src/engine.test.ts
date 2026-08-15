import { describe, expect, it } from 'vitest';
import { applyAction } from './engine.js';
import type { GameState } from './types.js';

describe('applyAction', () => {
  it('is not yet implemented (placeholder until game rules land)', () => {
    const state = {} as GameState;
    expect(() => applyAction(state, { type: 'noop', playerId: 'p1' })).toThrow('not implemented');
  });
});
