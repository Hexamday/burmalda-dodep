import express from "express";
import { v4 as uuid } from "uuid";
import { getSession, saveSession } from "./db.js";
import { spin } from "./spin.js";
import { Session } from "./types.js";

const app = express();
app.use(express.json());

app.post("/api/session", async (_, res) => {
  const session: Session = {
    id: uuid(),
    ownerKey: uuid(),
    mode: "win",
    items: []
  };
  await saveSession(session);
  res.json({ sessionId: session.id, ownerKey: session.ownerKey });
});

app.get("/api/session/:id", async (req, res) => {
  const s = await getSession(req.params.id);
  if (!s) return res.sendStatus(404);
  res.json(s);
});

app.put("/api/session/:id", async (req, res) => {
  const s = await getSession(req.params.id);
  if (!s) return res.sendStatus(404);
  if (req.headers["x-owner-key"] !== s.ownerKey) return res.sendStatus(403);

  const updated = { ...s, ...req.body };
  await saveSession(updated);
  res.json(updated);
});

app.post("/api/session/:id/spin", async (req, res) => {
  const s = await getSession(req.params.id);
  if (!s) return res.sendStatus(404);
  if (req.headers["x-owner-key"] !== s.ownerKey) return res.sendStatus(403);

  const result = spin(s.items, s.mode);

  if (s.mode === "elimination") {
    s.items = s.items.map(i =>
      i.id === result.id ? { ...i, eliminated: true } : i
    );
  }

  await saveSession(s);
  res.json({ result, session: s });
});

app.listen(3000, () => {
  console.log("burmalda-dodep backend on :3000");
});