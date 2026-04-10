const { getGames, getGameById, createGame, updateGame, patchGame, deleteGame } = require("../data/games");

/**
 * Get all games with optional filtering
 */
const getAllGames = async (req, res) => {
  try {
    const { genre, platform, multiplayer, search, status, categories } = req.query;

    const filters = {};
    if (genre) filters.genre = genre;
    if (platform) filters.platform = platform;
    if (multiplayer !== undefined) filters.multiplayer = multiplayer === "true";
    if (search) filters.search = search;
    if (status) filters.status = status;
    if (categories) filters.categories = categories.split(",").map(cat => cat.trim()).filter(Boolean);

    const games = await getGames(filters);

    res.json({
      success: true,
      count: games.length,
      data: games
    });
  } catch (error) {
    console.error("Error fetching games:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

/**
 * Get a single game by ID
 */
const getGame = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID"
      });
    }

    const game = await getGameById(id);
    if (!game) {
      return res.status(404).json({
        success: false,
        message: "Game not found"
      });
    }

    res.json({
      success: true,
      data: game
    });
  } catch (error) {
    console.error("Error fetching game:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

/**
 * Create a new game
 */
const addGame = async (req, res) => {
  try {
    const gameData = req.body;
    const newGame = await createGame(gameData);

    res.status(201).json({
      success: true,
      data: newGame
    });
  } catch (error) {
    console.error("Error creating game:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

/**
 * Replace a game completely
 */
const replaceGame = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID"
      });
    }

    const gameData = req.body;
    const updatedGame = await updateGame(id, gameData);

    if (!updatedGame) {
      return res.status(404).json({
        success: false,
        message: "Game not found"
      });
    }

    res.json({
      success: true,
      data: updatedGame
    });
  } catch (error) {
    console.error("Error updating game:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

/**
 * Update a game partially
 */
const modifyGame = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID"
      });
    }

    const updates = req.body;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields to update"
      });
    }

    const updatedGame = await patchGame(id, updates);

    if (!updatedGame) {
      return res.status(404).json({
        success: false,
        message: "Game not found"
      });
    }

    res.json({
      success: true,
      data: updatedGame
    });
  } catch (error) {
    console.error("Error patching game:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

/**
 * Delete a game
 */
const removeGame = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid game ID"
      });
    }

    const deletedGame = await deleteGame(id);

    if (!deletedGame) {
      return res.status(404).json({
        success: false,
        message: "Game not found"
      });
    }

    res.json({
      success: true,
      data: deletedGame
    });
  } catch (error) {
    console.error("Error deleting game:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = {
  getAllGames,
  getGame,
  addGame,
  replaceGame,
  modifyGame,
  removeGame
};