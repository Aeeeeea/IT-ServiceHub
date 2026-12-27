const db = require("./database-pg");

async function createTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS security_events (
      id SERIAL PRIMARY KEY,
      event_type TEXT NOT NULL,
      email TEXT,
      ip_address TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
  console.log("security_events table is ready.");
  await db.end();
}

createTable().catch((error) => {
  console.error(error.message);
  process.exit(1);
});