const { Pool } = require("pg");

const pool = new Pool({
  user: "johanncaoile", // ✅ your mac username
  host: "localhost",
  database: "sweldosync_db",
  password: "", // ✅ leave empty if you didn't set one
  port: 5432,
});

module.exports = pool;