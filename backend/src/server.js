
import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Check database connection
try {
  await pool.query("SELECT 1");

  console.log("Connected to MariaDB");
} catch (err) {
  console.error(
    "Could not connect to MariaDB:",
    err.message
  );

  process.exit(1);
}

// Start Express server
app.listen(PORT, () => {
  console.log(
    `Art Gallery API running on http://localhost:${PORT}`
  );
});
