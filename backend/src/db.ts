import sqlite3 from "sqlite3";
import { open } from "sqlite";
import { Session } from "./types.js";

const DB_PATH = process.env.DB_PATH || "/data/db.sqlite";

export const db = await open({
  filename: DB_PATH,
  driver: sqlite3.Database
});

await db.exec(`
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  ownerKey TEXT,
  data TEXT
);
`);

export async function saveSession(session: Session) {
  await db.run(
    `INSERT OR REPLACE INTO sessions (id, ownerKey, data)
     VALUES (?, ?, ?)`,
    session.id,
    session.ownerKey,
    JSON.stringify(session)
  );
}

export async function getSession(id: string): Promise<Session | null> {
  const row = await db.get(`SELECT data FROM sessions WHERE id = ?`, id);
  return row ? JSON.parse(row.data) : null;
}