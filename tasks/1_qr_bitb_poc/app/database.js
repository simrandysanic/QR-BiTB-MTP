// app/database.js
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.join(__dirname, "../credentials.db");

function initDB() {
  const db = new sqlite3.Database(dbPath);
  db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS users (firstName TEXT, email TEXT, password TEXT)");
  });
  db.close();
}

function saveCredentials(firstName, email, password) {
  const db = new sqlite3.Database(dbPath);
  const stmt = db.prepare("INSERT INTO users VALUES (?, ?, ?)");
  stmt.run(firstName, email, password);
  stmt.finalize();
  db.close();
}

module.exports = { initDB, saveCredentials };
