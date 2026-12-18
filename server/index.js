const express = require("express");
const { Pool } = require("pg");

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function init() {
  await pool.query("CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, at TIMESTAMPTZ DEFAULT now())");
}

app.get("/api/health", async (_req, res) => {
  try { await pool.query("SELECT 1"); res.json({ ok: true, db: "connected" }); }
  catch (e) { res.status(500).json({ ok: false, db: String(e.message || e) }); }
});

app.post("/api/visits", async (_req, res) => {
  try {
    await pool.query("INSERT INTO visits DEFAULT VALUES");
    const r = await pool.query("SELECT count(*)::int AS count FROM visits");
    res.json({ count: r.rows[0].count });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
});

const port = Number(process.env.PORT) || 5000;
init().then(() => app.listen(port, "0.0.0.0", () => console.log(`api on ${port}`)))
  .catch((e) => { console.error("db init failed", e); process.exit(1); });
