import Database from 'better-sqlite3';

// Append-only store for completed games, kept separate from live in-memory
// session state. Used later to derive balance signals (win rate by seat,
// damage per turn, etc.) - not a resume/recovery mechanism.

const db = new Database(process.env.CARDQUEST_DB_PATH ?? 'cardquest.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS game_results (
    game_id TEXT PRIMARY KEY,
    winner_id TEXT NOT NULL,
    turn_count INTEGER NOT NULL,
    finished_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS game_actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id TEXT NOT NULL,
    player_id TEXT NOT NULL,
    action_type TEXT NOT NULL,
    payload TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export function recordAction(gameId: string, playerId: string, actionType: string, payload: unknown): void {
  db.prepare(
    'INSERT INTO game_actions (game_id, player_id, action_type, payload) VALUES (?, ?, ?, ?)',
  ).run(gameId, playerId, actionType, payload === undefined ? null : JSON.stringify(payload));
}

export function recordGameResult(gameId: string, winnerId: string, turnCount: number): void {
  db.prepare(
    'INSERT OR REPLACE INTO game_results (game_id, winner_id, turn_count) VALUES (?, ?, ?)',
  ).run(gameId, winnerId, turnCount);
}
