const {
  getGames,
  getGameById,
  createGame,
  updateGame,
  patchGame,
  deleteGame
} = require("../data/games");

const getAllGames = async (req, res, next) => {
  try {
    const { genre, platform, multiplayer, search } = req.query;
    const filters = {
      genre,
      platform,
      multiplayer: multiplayer === undefined ? undefined : multiplayer === "true",
      search
    };

    const games = await getGames(filters);
    res.status(200).json({ success: true, count: games.length, data: games });
  } catch (err) {
    next(err);
  }
};

const getGame = async (req, res, next) => {
  try {
    const game = await getGameById(req.params.id);
    if (!game) {
      return res.status(404).json({ success: false, message: `Game with id ${req.params.id} not found` });
    }
    res.status(200).json({ success: true, data: game });
  } catch (err) {
    next(err);
  }
};

const addGame = async (req, res, next) => {
  try {
    const { title, genre, platform, release_year, publisher, rating, multiplayer = false, price } = req.body;

    const newGame = await createGame({ title, genre, platform, release_year, publisher, rating, multiplayer, price });
    res.status(201).json({ success: true, data: newGame });
  } catch (err) {
    next(err);
  }
};

const replaceGame = async (req, res, next) => {
  try {
    const id = req.params.id;
    const game = await updateGame(id, req.body);
    if (!game) {
      return res.status(404).json({ success: false, message: `Game with id ${id} not found` });
    }
    res.status(200).json({ success: true, data: game });
  } catch (err) {
    next(err);
  }
};

const modifyGame = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    if (!updates || Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "No valid fields provided for update" });
    }

    const game = await patchGame(id, updates);
    if (!game) {
      return res.status(404).json({ success: false, message: `Game with id ${id} not found` });
    }
    res.status(200).json({ success: true, data: game });
  } catch (err) {
    next(err);
  }
};

const removeGame = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await deleteGame(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: `Game with id ${id} not found` });
    }

    res.status(200).json({ success: true, message: `Game '${deleted.title}' deleted successfully`, data: deleted });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllGames, getGame, addGame, replaceGame, modifyGame, removeGame };