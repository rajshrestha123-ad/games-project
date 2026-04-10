const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "games.db");
const db = new sqlite3.Database(dbPath);

// Initialize database synchronously
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      genre TEXT NOT NULL,
      platform TEXT NOT NULL,
      release_year INTEGER NOT NULL,
      publisher TEXT NOT NULL,
      rating REAL NOT NULL,
      multiplayer INTEGER NOT NULL,
      price REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'To Do',
      categories TEXT NOT NULL DEFAULT '[]'
    )
  `);

  db.get(`SELECT COUNT(1) as count FROM games`, (err, row) => {
    if (!err && (!row || row.count === 0)) {
      seedGames();
    }
  });
});

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

const seedGames = () => {
  const games = [
    { title: "Legend of Heroes", genre: "RPG", platform: "PC", release_year: 2018, publisher: "Alpha Games", rating: 4.7, multiplayer: false, price: 29.99, status: "Done", categories: ["Fantasy", "Story-Driven", "Single-Player"] },
    { title: "Sky Arena", genre: "Action", platform: "Xbox", release_year: 2021, publisher: "Orbit Interactive", rating: 4.5, multiplayer: true, price: 49.99, status: "Done", categories: ["Competitive", "Multiplayer", "Fast-Paced"] },
    { title: "Neo City Tycoon", genre: "Simulation", platform: "PC", release_year: 2020, publisher: "UrbanPixel", rating: 4.3, multiplayer: false, price: 24.95, status: "Doing", categories: ["City-Building", "Management", "Strategy"] },
    { title: "Mystic Puzzle", genre: "Puzzle", platform: "Switch", release_year: 2019, publisher: "BrainWorks", rating: 4.2, multiplayer: false, price: 19.99, status: "Done", categories: ["Brain-Teaser", "Relaxing", "Family-Friendly"] },
    { title: "All-Star Racing", genre: "Racing", platform: "PlayStation", release_year: 2022, publisher: "TrackForge", rating: 4.8, multiplayer: true, price: 59.99, status: "Done", categories: ["Racing", "Multiplayer", "High-Octane"] },
    { title: "Cyber Ninja", genre: "Stealth", platform: "PC", release_year: 2023, publisher: "Red Tiger", rating: 4.4, multiplayer: false, price: 34.99, status: "To Do", categories: ["Stealth", "Action", "Cyberpunk"] },
    { title: "Galactic Defense", genre: "Strategy", platform: "PC", release_year: 2017, publisher: "NovaCore", rating: 4.1, multiplayer: true, price: 22.5, status: "Done", categories: ["Tower-Defense", "Sci-Fi", "Strategy"] },
    { title: "Wildland Explorer", genre: "Adventure", platform: "PC", release_year: 2024, publisher: "Horizon Studios", rating: 4.6, multiplayer: false, price: 39.99, status: "Doing", categories: ["Open-World", "Exploration", "Nature"] },
    { title: "Ocean Odyssey", genre: "Adventure", platform: "Switch", release_year: 2021, publisher: "BlueWave", rating: 4.0, multiplayer: true, price: 29.0, status: "Done", categories: ["Underwater", "Adventure", "Co-op"] },
    { title: "Tower of Fate", genre: "RPG", platform: "PlayStation", release_year: 2016, publisher: "Legacy Games", rating: 4.3, multiplayer: false, price: 27.49, status: "To Do", categories: ["Classic", "RPG", "Retro"] },
    { title: "Planet Builders", genre: "Simulation", platform: "PC", release_year: 2022, publisher: "Constructa", rating: 4.5, multiplayer: true, price: 44.99, status: "Doing", categories: ["Space", "Building", "Co-op"] },
    { title: "Thunder Squad", genre: "Shooter", platform: "Xbox", release_year: 2019, publisher: "Pulse Games", rating: 4.2, multiplayer: true, price: 39.99, status: "Done", categories: ["Shooter", "Team-Based", "Competitive"] },
    { title: "Ancient Ruins", genre: "Puzzle", platform: "PC", release_year: 2018, publisher: "Mystic Labs", rating: 4.1, multiplayer: false, price: 18.5, status: "To Do", categories: ["Archaeology", "Mystery", "Puzzle"] },
    { title: "Fantasy League", genre: "Sports", platform: "PlayStation", release_year: 2023, publisher: "ArenaWorks", rating: 4.6, multiplayer: true, price: 54.99, status: "Done", categories: ["Sports", "Fantasy", "Management"] },
    { title: "Space Traders", genre: "Strategy", platform: "PC", release_year: 2019, publisher: "GalactiCorp", rating: 4.4, multiplayer: true, price: 31.0, status: "Doing", categories: ["Trading", "Space", "Economy"] },
    { title: "Hero Runner", genre: "Platformer", platform: "Switch", release_year: 2020, publisher: "Pixel Blaze", rating: 4.2, multiplayer: false, price: 21.99, status: "To Do", categories: ["Platformer", "Retro", "Arcade"] },
    { title: "Final Quantum", genre: "Action", platform: "PC", release_year: 2024, publisher: "NovaFire", rating: 4.9, multiplayer: true, price: 59.99, status: "Done", categories: ["Sci-Fi", "Action", "Multiplayer"] },
    { title: "Backcountry Survivor", genre: "Adventure", platform: "Xbox", release_year: 2021, publisher: "TrailBlaze", rating: 4.0, multiplayer: false, price: 26.0, status: "To Do", categories: ["Survival", "Nature", "Adventure"] },
    { title: "Digital Dreams", genre: "Indie", platform: "PC", release_year: 2023, publisher: "IndieWorks", rating: 4.7, multiplayer: false, price: 14.99, status: "Doing", categories: ["Indie", "Artistic", "Experimental"] },
    { title: "Quantum Chess", genre: "Strategy", platform: "PC", release_year: 2022, publisher: "MindGames", rating: 4.8, multiplayer: true, price: 9.99, status: "Done", categories: ["Chess", "Quantum", "Mind-Bending"] }
  ];

  for (const game of games) {
    db.run(
      `INSERT INTO games (title, genre, platform, release_year, publisher, rating, multiplayer, price, status, categories)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [game.title, game.genre, game.platform, game.release_year, game.publisher, game.rating, game.multiplayer ? 1 : 0, game.price, game.status, JSON.stringify(game.categories)]
    );
  }
};

const ensureDatabase = async () => {
  await run(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      genre TEXT NOT NULL,
      platform TEXT NOT NULL,
      release_year INTEGER NOT NULL,
      publisher TEXT NOT NULL,
      rating REAL NOT NULL,
      multiplayer INTEGER NOT NULL,
      price REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'To Do',
      categories TEXT NOT NULL DEFAULT '[]'
    )
  `);

  const record = await get(`SELECT COUNT(1) as count FROM games`);
  if (!record || record.count === 0) {
    await seedGames();
  }
};

const normalizeDbGame = row => ({
  ...row,
  multiplayer: Boolean(row.multiplayer),
  categories: JSON.parse(row.categories || '[]')
});

const getGames = async ({ genre, platform, multiplayer, search } = {}) => {
  let query = "SELECT * FROM games";
  const clauses = [];
  const params = [];

  if (genre) {
    clauses.push("LOWER(genre) = LOWER(?)");
    params.push(genre);
  }
  if (platform) {
    clauses.push("LOWER(platform) = LOWER(?)");
    params.push(platform);
  }
  if (multiplayer !== undefined) {
    clauses.push("multiplayer = ?");
    params.push(multiplayer ? 1 : 0);
  }
  if (search) {
    clauses.push("(LOWER(title) LIKE ? OR LOWER(genre) LIKE ? OR LOWER(platform) LIKE ? OR LOWER(publisher) LIKE ?)");
    const term = `%${String(search).toLowerCase()}%`;
    params.push(term, term, term, term);
  }

  if (clauses.length) query += " WHERE " + clauses.join(" AND ");

  const rows = await all(query, params);
  return rows.map(normalizeDbGame);
};

const getGameById = async id => {
  const row = await get("SELECT * FROM games WHERE id = ?", [id]);
  return row ? normalizeDbGame(row) : null;
};

const createGame = async game => {
  const { title, genre, platform, release_year, publisher, rating, multiplayer = false, price } = game;
  const result = await run(
    `INSERT INTO games (title, genre, platform, release_year, publisher, rating, multiplayer, price)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, genre, platform, release_year, publisher, rating, multiplayer ? 1 : 0, price]
  );
  return getGameById(result.id);
};

const updateGame = async (id, game) => {
  const existing = await getGameById(id);
  if (!existing) return null;

  const { title, genre, platform, release_year, publisher, rating, multiplayer, price } = game;

  await run(
    `UPDATE games SET title = ?, genre = ?, platform = ?, release_year = ?, publisher = ?, rating = ?, multiplayer = ?, price = ? WHERE id = ?`,
    [title, genre, platform, release_year, publisher, rating, multiplayer ? 1 : 0, price, id]
  );

  return getGameById(id);
};

const patchGame = async (id, updates) => {
  const existing = await getGameById(id);
  if (!existing) return null;

  const updated = { ...existing, ...updates };

  await run(
    `UPDATE games SET title = ?, genre = ?, platform = ?, release_year = ?, publisher = ?, rating = ?, multiplayer = ?, price = ?, status = ?, categories = ? WHERE id = ?`,
    [updated.title, updated.genre, updated.platform, updated.release_year, updated.publisher, updated.rating, updated.multiplayer ? 1 : 0, updated.price, updated.status, JSON.stringify(updated.categories), id]
  );

  return getGameById(id);
};

const deleteGame = async id => {
  const existing = await getGameById(id);
  if (!existing) return null;
  await run("DELETE FROM games WHERE id = ?", [id]);
  return existing;
};

const resetGames = async () => {
  await run("DELETE FROM games");
  await run("DELETE FROM sqlite_sequence WHERE name='games'");
  seedGames();
};

module.exports = {
  getGames,
  getGameById,
  createGame,
  updateGame,
  patchGame,
  deleteGame,
  resetGames
};
