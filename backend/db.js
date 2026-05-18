const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("../database.db");

// ✅ UPDATED TABLE (with username)
db.run(`
CREATE TABLE IF NOT EXISTS predictions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  stage TEXT,
  confidence REAL,
  risk TEXT,
  recommendation TEXT,
  image TEXT,
  gradcam TEXT,
  timestamp TEXT,
  type TEXT,
  prediction_mode TEXT
)
`);

db.run(`
  CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT,
  full_name TEXT,
  age INTEGER,
  email TEXT,
  phone TEXT,
  profile_pic TEXT
)
`);

module.exports = db;



// CREATE TABLE IF NOT EXISTS users (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   username TEXT UNIQUE,
//   password TEXT
// )











// const sqlite3 = require("sqlite3").verbose();

// const db = new sqlite3.Database("../database.db");

// db.run(`
// CREATE TABLE IF NOT EXISTS records (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   stage TEXT,
//   confidence REAL,
//   risk TEXT,
//   timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
// )
// `);

// db.run(`
// CREATE TABLE IF NOT EXISTS users (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   username TEXT UNIQUE,
//   password TEXT
// )
// `);

// module.exports = db;