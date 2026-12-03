require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();


const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'fistnfury.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database connection error:', err.message);
  else console.log('Connected to SQLite database at:', dbPath);
});


const characters = [
  ['Theresa', 'SPEED', 60, 40, 25, 35, 40, 'Dash Dodge', '20% chance to dodge an incoming attack'],
  ['Theo', 'TECHNICAL', 35, 30, 30, 30, 75, 'Overcharge', 'Special moves cost less energy'],
  ['Baira', 'BALANCED', 40, 40, 40, 40, 40, 'Clutch', 'Deals 25% more damage when health is below 30%'],
  ['Geo', 'TANK', 15, 35, 60, 70, 20, 'Iron Skin', 'Takes 15% less damage while blocking'],
];

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL,
    speed INTEGER NOT NULL,
    attack INTEGER NOT NULL,
    heavy_attack INTEGER NOT NULL,
    health INTEGER NOT NULL,
    energy INTEGER NOT NULL,
    ability_name TEXT,
    ability_description TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player1_id TEXT NOT NULL,
    player2_id TEXT NOT NULL,
    player1_character TEXT NOT NULL,
    player2_character TEXT NOT NULL,
    winner_character TEXT NOT NULL,
    loser_character TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS rounds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    match_id INTEGER NOT NULL,
    round_number INTEGER NOT NULL,
    winner_character TEXT NOT NULL,
    damage_dealt INTEGER,
    hp_left INTEGER
  )`);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));