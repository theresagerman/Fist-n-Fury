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

// name, role, speed, attack, heavy attack, health, energy, ability name, ability description
const characters = [
  ['Theresa', 'SPEED', 60, 40, 25, 35, 40, 'Dash Dodge', '20% chance to dodge an incoming attack'],
  ['Theo', 'TECHNICAL', 35, 30, 30, 30, 75, 'Overcharge', 'Special moves cost less energy'],
  ['Baira', 'BALANCED', 40, 40, 40, 40, 40, 'Clutch', 'Deals 25% more damage when health is below 30%'],
  ['Geo', 'TANK', 15, 35, 60, 70, 20, 'Iron Skin', 'Takes 15% less damage while blocking'],
];

// Test accounts: [username, plain password]
const seedUsers = [
  ['player1', 'player1pass'],
  ['player2', 'player2pass'],
];

/* ---------------------------------------------------------
   CREATE ALL TABLES (serialize = run one after another, in order)
--------------------------------------------------------- */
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

  // MATCHES (one row per finished game)
  db.run(`CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player1_id TEXT NOT NULL,
    player2_id TEXT NOT NULL,
    player1_character TEXT NOT NULL,
    player2_character TEXT NOT NULL,
    winner_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // MATCH SETUP (the picks made in Character Select, before the fight starts)
  db.run(`CREATE TABLE IF NOT EXISTS match_setup (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player1_id TEXT NOT NULL,
    player2_id TEXT NOT NULL,
    player1_character TEXT NOT NULL,
    player2_character TEXT NOT NULL,
    stage TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Fill the characters table (updates a fighter if the name already exists)
  characters.forEach((c) => {
    db.run(
      `INSERT INTO characters
        (name, role, speed, attack, heavy_attack, health, energy, ability_name, ability_description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(name) DO UPDATE SET
        role = excluded.role, speed = excluded.speed, attack = excluded.attack,
        heavy_attack = excluded.heavy_attack, health = excluded.health, energy = excluded.energy,
        ability_name = excluded.ability_name, ability_description = excluded.ability_description`,
      c
    );
  });

  // Seed test users (skips any username that already exists)
  seedUsers.forEach(([username, password]) => {
    const hash = bcrypt.hashSync(password, 10);
    db.run(
      `INSERT OR IGNORE INTO users (id, username, password_hash) VALUES (?, ?, ?)`,
      [uuidv4(), username, hash],
      (err) => {
        if (err) console.error(`Seed error for ${username}:`, err.message);
      }
    );
  });
});

/* ---------------------------------------------------------
   REGISTER
--------------------------------------------------------- */
app.post('/api/register', async (req, res) => {
  const username = (req.body.username || '').trim();
  const { password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  try {
    const password_hash = await bcrypt.hash(password, 10);
    const id = uuidv4();
    db.run(
      'INSERT INTO users (id, username, password_hash) VALUES (?, ?, ?)',
      [id, username, password_hash],
      function (err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(409).json({ error: 'Username already taken' });
          }
          return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({ id, username });
      }
    );
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
});

/* ---------------------------------------------------------
   LOGIN (used twice for dual login: Player 1 and Player 2)
--------------------------------------------------------- */
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (!user) return res.status(401).json({ error: 'Invalid username or password' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid username or password' });

    res.json({ id: user.id, username: user.username });
  });
});

/* ---------------------------------------------------------
   GET ALL CHARACTERS
--------------------------------------------------------- */
app.get('/api/characters', (req, res) => {
  db.all('SELECT * FROM characters', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(rows);
  });
});

/* ---------------------------------------------------------
   SAVE THE CHARACTER PICKS (from Character Select)
--------------------------------------------------------- */
app.post('/api/match-setup', (req, res) => {
  const { player1_id, player2_id, player1_character, player2_character, stage } = req.body;

  if (!player1_id || !player2_id || !player1_character || !player2_character) {
    return res.status(400).json({ error: 'Missing setup data' });
  }

  db.run(
    `INSERT INTO match_setup (player1_id, player2_id, player1_character, player2_character, stage)
     VALUES (?, ?, ?, ?, ?)`,
    [player1_id, player2_id, player1_character, player2_character, stage || null],
    function (err) {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.status(201).json({ setup_id: this.lastID });
    }
  );
});

/* ---------------------------------------------------------
   READ THE PICKS (Fightscene uses this to know who P1 and P2 are)
--------------------------------------------------------- */
app.get('/api/match-setup/:id', (req, res) => {
  db.get('SELECT * FROM match_setup WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (!row) return res.status(404).json({ error: 'Setup not found' });
    res.json(row);
  });
});

/* ---------------------------------------------------------
   SAVE A FINISHED GAME
--------------------------------------------------------- */
app.post('/api/matches', (req, res) => {
  const { player1_id, player2_id, player1_character, player2_character, winner_id } = req.body;

  if (!player1_id || !player2_id || !player1_character || !player2_character || !winner_id) {
    return res.status(400).json({ error: 'Missing match data' });
  }

  if (player1_id === player2_id) {
    return res.status(400).json({ error: 'Player 1 and Player 2 must be different accounts' });
  }

  if (winner_id !== player1_id && winner_id !== player2_id) {
    return res.status(400).json({ error: 'Winner must be one of the two players' });
  }

  db.run(
    `INSERT INTO matches (player1_id, player2_id, player1_character, player2_character, winner_id)
     VALUES (?, ?, ?, ?, ?)`,
    [player1_id, player2_id, player1_character, player2_character, winner_id],
    function (err) {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.status(201).json({ match_id: this.lastID });
    }
  );
});

/* ---------------------------------------------------------
   MATCH HISTORY
--------------------------------------------------------- */
app.get('/api/matches', (req, res) => {
  db.all(
    `SELECT m.id,
            u1.username AS player1,
            COALESCE(u2.username, 'guest') AS player2,
            m.player1_character,
            m.player2_character,
            COALESCE(w.username, 'guest') AS winner,
            m.created_at
     FROM matches m
     JOIN users u1 ON u1.id = m.player1_id
     LEFT JOIN users u2 ON u2.id = m.player2_id
     LEFT JOIN users w ON w.id = m.winner_id
     ORDER BY m.id DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(rows);
    }
  );
});

/* ---------------------------------------------------------
   LEADERBOARD (ranks the USERS)
--------------------------------------------------------- */
app.get('/api/leaderboard', (req, res) => {
  db.all(
    `SELECT u.username,
            s.character,
            SUM(s.won) AS wins,
            COUNT(*) - SUM(s.won) AS losses,
            ROUND(100.0 * SUM(s.won) / COUNT(*)) AS win_rate
     FROM (
       SELECT player1_id AS user_id, player1_character AS character,
              CASE WHEN winner_id = player1_id THEN 1 ELSE 0 END AS won
       FROM matches
       UNION ALL
       SELECT player2_id, player2_character,
              CASE WHEN winner_id = player2_id THEN 1 ELSE 0 END
       FROM matches
     ) s
     JOIN users u ON u.id = s.user_id
     GROUP BY u.id, s.character
     ORDER BY wins DESC, win_rate DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(rows);
    }
  );
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));