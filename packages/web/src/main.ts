import type { GameState } from '@cardquest/shared';

// Deliberately minimal: no framework, no client-side game logic. The
// server is the sole authority; this client sends actions and renders
// whatever state it's pushed, faithfully and without animation.

const SERVER_URL = import.meta.env.VITE_SERVER_URL ?? 'http://localhost:3000';

const stateEl = document.getElementById('state')!;

function render(state: GameState): void {
  stateEl.textContent = JSON.stringify(state, null, 2);
}

async function connect(gameId: string): Promise<void> {
  const source = new EventSource(`${SERVER_URL}/games/${gameId}/events`);
  source.addEventListener('state', (event) => {
    render(JSON.parse((event as MessageEvent).data));
  });
  source.onerror = () => {
    stateEl.textContent = 'disconnected, retrying...';
  };
}

async function bootstrap(): Promise<void> {
  const res = await fetch(`${SERVER_URL}/games`, { method: 'POST' });
  const state: GameState = await res.json();
  render(state);
  await connect(state.id);
}

void bootstrap();
