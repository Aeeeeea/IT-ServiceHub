const db = require("./database-pg");

async function run() {
  await db.query(
    "ALTER TABLE security_events ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'Open'"
  );
  console.log("status column is ready.");
  await db.end();
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});