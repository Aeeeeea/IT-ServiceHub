const express = require("express");
const db = require("../database-pg");
const { authenticateToken, requireITAccess } = require("../middleware/auth");

const router = express.Router();

router.get("/", authenticateToken, requireITAccess, async (req, res) => {
  try {
    const result = await db.query(`
      SELECT s.id, s.email, s.ip_address, s.created_at, s.status, COUNT(f.id)::int AS failed_count
      FROM security_events s
      JOIN security_events f
        ON f.email = s.email
        AND f.event_type = 'LOGIN_FAILED'
        AND f.created_at BETWEEN s.created_at - INTERVAL '5 minutes' AND s.created_at
      WHERE s.event_type = 'LOGIN_SUCCESS'
      GROUP BY s.id
      HAVING COUNT(f.id) >= 3
      ORDER BY s.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error("Failed to load alerts:", error);
    res.status(500).json({ message: "Failed to load alerts." });
  }
});
router.patch("/:id", authenticateToken, requireITAccess, async (req, res) => {
  const { status } = req.body;

  if (!["Open", "Investigating", "Closed"].includes(status)) {
    return res.status(400).json({ message: "Invalid status." });
  }

  try {
    await db.query("UPDATE security_events SET status = $1 WHERE id = $2", [
      status,
      req.params.id,
    ]);
    res.json({ message: "Status updated." });
  } catch (error) {
    console.error("Failed to update alert:", error);
    res.status(500).json({ message: "Failed to update alert." });
  }
});
router.get("/spraying", authenticateToken, requireITAccess, async (req, res) => {
  try {
    const result = await db.query(`
      SELECT ip_address,
             COUNT(DISTINCT email)::int AS account_count,
             MAX(created_at) AS last_seen
      FROM security_events
      WHERE event_type = 'LOGIN_FAILED'
      GROUP BY ip_address,
               FLOOR(EXTRACT(EPOCH FROM created_at) / 600)
      HAVING COUNT(DISTINCT email) >= 3
      ORDER BY last_seen DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error("Failed to detect spraying:", error);
    res.status(500).json({ message: "Failed to detect spraying." });
  }
});
module.exports = router;