const express = require("express");
const router = express.Router();
const {
  getAllGames,
  getGame,
  addGame,
  replaceGame,
  modifyGame,
  removeGame
} = require("../controllers/gamesController");
const { validateGame, validateId } = require("../middleware/validate");

/**
 * @api {get} /api/games Get All Games
 * @apiName GetAllGames
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiQuery {String} [genre] filter by genre
 * @apiQuery {String} [platform] filter by platform
 * @apiQuery {Boolean} [multiplayer] filter by multiplayer true|false
 * @apiQuery {String} [search] search title/genre/platform/publisher
 *
 * @apiSuccess {Boolean} success
 * @apiSuccess {Number} count
 * @apiSuccess {Object[]} data
 */
router.get("/", getAllGames);

/**
 * @api {get} /api/games/:id Get a Game by ID
 * @apiName GetGameById
 * @apiGroup Games
 * @apiVersion 1.0.0
 * @apiParam {Number} id Game unique ID
 */
router.get("/:id", validateId, getGame);

/**
 * @api {post} /api/games Create Game
 * @apiName CreateGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 */
router.post("/", validateGame, addGame);

/**
 * @api {put} /api/games/:id Replace Game
 * @apiName ReplaceGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 * @apiParam {Number} id Game unique ID
 */
router.put("/:id", validateId, validateGame, replaceGame);

/**
 * @api {patch} /api/games/:id Update Game
 * @apiName UpdateGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 * @apiParam {Number} id Game unique ID
 */
router.patch("/:id", validateId, modifyGame);

/**
 * @api {delete} /api/games/:id Delete Game
 * @apiName DeleteGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 * @apiParam {Number} id Game unique ID
 */
router.delete("/:id", validateId, removeGame);

module.exports = router;