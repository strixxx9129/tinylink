import express from "express";
import { pool } from "../db.js";

const router = express.Router();

//
// POST /api/links - create new link
//
router.post("/", async (req, res) => {
  const { url, code } = req.body;

  // Validate URL
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL" });
  }

  // Check duplicate
  const exists = await pool.query("SELECT * FROM links WHERE code=$1", [code]);
  if (exists.rows.length > 0) {
    return res.status(409).json({ error: "Code already exists" });
  }

  // Insert
  const result = await pool.query(
    "INSERT INTO links(code, url) VALUES($1,$2) RETURNING *",
    [code, url]
  );

  res.json(result.rows[0]);
});

//
// GET /api/links - list all links
//
router.get("/", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM links ORDER BY created_at DESC"
  );
  res.json(result.rows);
});

//
// GET /api/links/:code - stats for one code
//
router.get("/:code", async (req, res) => {
  const { code } = req.params;
  const result = await pool.query("SELECT * FROM links WHERE code=$1", [code]);

  if (result.rows.length === 0)
    return res.status(404).json({ error: "Not Found" });

  res.json(result.rows[0]);
});

//
// DELETE /api/links/:code
//
router.delete("/:code", async (req, res) => {
  const result = await pool.query(
    "DELETE FROM links WHERE code=$1 RETURNING *",
    [req.params.code]
  );

  if (result.rows.length === 0)
    return res.status(404).json({ error: "Not Found" });

  res.json({ ok: true });
});

export default router;
