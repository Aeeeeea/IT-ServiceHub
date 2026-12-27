const db = require("./database-pg");

async function detect() {
  const result = await db.query(`
    SELECT s.email, s.ip_address, s.created_at, COUNT(f.id) AS failed_count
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

  console.log("HIGH: success after repeated failures");
  console.table(result.rows);
  await db.end();
}

detect().catch((error) => {
  console.error(error.message);
  process.exit(1);
});