import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error(
    "JWT_SECRET is missing or too short (minimum 32 characters)."
  );
  process.exit(1);
}

async function waitForDatabase(attempts = 10, delayMs = 3000) {
  for (let i = 1; i <= attempts; i++) {
    try {
      await pool.query("SELECT 1");
      console.log("Connected to MariaDB");
      return;
    } catch (err) {
      console.log(
        `Database unavailable (${i}/${attempts}): ${err.message}`
      );

      await new Promise((resolve) =>
        setTimeout(resolve, delayMs)
      );
    }
  }

  console.error("Could not connect to MariaDB.");
  process.exit(1);
}

await waitForDatabase();

app.listen(PORT, () => {
  console.log(`Art Gallery API running on port ${PORT}`);
});