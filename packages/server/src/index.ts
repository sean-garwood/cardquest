import { randomUUID } from 'node:crypto';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import type { GameState } from '@cardquest/shared';
import { recordAction } from './records.js';
import { createSession, getSession, publishState } from './sessions.js';

const app = new Hono();

app.get('/health', (c) => c.json({ ok: true }));

// Stub session factory. Real initial-state setup (starting equipment,
// monster tiers, community pile) is part of the deferred game engine work.
app.post('/games', (c) => {
  const state: GameState = {
    id: randomUUID(),
    players: [
      { id: randomUUID(), xp: 0, upgradeTokens: 1, areas: { hand: [], itemSlot: null, equip: { sword: null, shield: null } } },
      { id: randomUUID(), xp: 0, upgradeTokens: 1, areas: { hand: [], itemSlot: null, equip: { sword: null, shield: null } } },
    ],
    community: [],
    discard: { cards: [] },
    monsterTiers: [],
    turn: { activePlayerId: '', phase: 'draw' },
  };
  state.turn.activePlayerId = state.players[0].id;
  const session = createSession(state);
  return c.json(session.state, 201);
});

app.post('/games/:id/actions/:actionType', async (c) => {
  const session = getSession(c.req.param('id'));
  if (!session) return c.json({ error: 'game not found' }, 404);

  const actionType = c.req.param('actionType');
  const payload = await c.req.json().catch(() => undefined);
  const playerId = typeof payload === 'object' && payload !== null && 'playerId' in payload
    ? String((payload as { playerId: unknown }).playerId)
    : '';

  recordAction(session.state.id, playerId, actionType, payload);

  // TODO: replace with shared engine's applyAction once game rules land.
  return c.json({ error: 'not implemented' }, 501);
});

app.get('/games/:id/events', (c) => {
  const session = getSession(c.req.param('id'));
  if (!session) return c.json({ error: 'game not found' }, 404);

  return streamSSE(c, async (stream) => {
    const send = (state: GameState) => stream.writeSSE({ event: 'state', data: JSON.stringify(state) });
    await send(session.state);

    const onState = (state: GameState) => {
      void send(state);
    };
    session.emitter.on('state', onState);

    try {
      while (!stream.aborted) {
        await stream.sleep(15000);
        await stream.writeSSE({ event: 'ping', data: 'keepalive' });
      }
    } finally {
      session.emitter.off('state', onState);
    }
  });
});

// Exposed for manual testing / future use; not wired to a route yet.
export { publishState };

const port = Number(process.env.PORT ?? 3000);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`cardquest server listening on http://localhost:${info.port}`);
});
