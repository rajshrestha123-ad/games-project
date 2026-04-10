const express = require("express");
const router = express.Router();
const gamesController = require("../controllers/gamesController");
const validateGame = require("../middleware/validate");

/**
 * @api {get} /api/games Get all games
 * @apiName GetGames
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiQuery {String} [genre] Filter by genre
 * @apiQuery {String} [platform] Filter by platform
 * @apiQuery {Boolean} [multiplayer] Filter by multiplayer capability
 * @apiQuery {String} [search] Search in title
 * @apiQuery {String} [status] Filter by status (To Do, Doing, Done)
 * @apiQuery {String} [categories] Filter by categories (comma-separated)
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Number} count Number of games returned
 * @apiSuccess {Object[]} data Array of games
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "success": true,
 *       "count": 20,
 *       "data": [...]
 *     }
 */
router.get("/", gamesController.getAllGames);

/**
 * @api {get} /api/games/:id Get game by ID
 * @apiName GetGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiParam {Number} id Game's unique ID
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Game object
 *
 * @apiError {Boolean} success Success status
 * @apiError {String} message Error message
 */
router.get("/:id", gamesController.getGame);

/**
 * @api {post} /api/games Create new game
 * @apiName CreateGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiBody {String} title Game title
 * @apiBody {String} genre Game genre
 * @apiBody {String} platform Game platform
 * @apiBody {Number} release_year Release year
 * @apiBody {String} publisher Publisher name
 * @apiBody {Number} rating Game rating (0-5)
 * @apiBody {Boolean} multiplayer Multiplayer capability
 * @apiBody {Number} price Game price
 * @apiBody {String} status Game status (To Do, Doing, Done)
 * @apiBody {String[]} categories Game categories
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Created game object
 */
router.post("/", validateGame, gamesController.addGame);

/**
 * @api {put} /api/games/:id Update game fully
 * @apiName UpdateGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiParam {Number} id Game's unique ID
 * @apiBody {String} title Game title
 * @apiBody {String} genre Game genre
 * @apiBody {String} platform Game platform
 * @apiBody {Number} release_year Release year
 * @apiBody {String} publisher Publisher name
 * @apiBody {Number} rating Game rating (0-5)
 * @apiBody {Boolean} multiplayer Multiplayer capability
 * @apiBody {Number} price Game price
 * @apiBody {String} status Game status (To Do, Doing, Done)
 * @apiBody {String[]} categories Game categories
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Updated game object
 */
router.put("/:id", validateGame, gamesController.replaceGame);

/**
 * @api {patch} /api/games/:id Update game partially
 * @apiName PatchGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiParam {Number} id Game's unique ID
 * @apiBody {String} [title] Game title
 * @apiBody {String} [genre] Game genre
 * @apiBody {String} [platform] Game platform
 * @apiBody {Number} [release_year] Release year
 * @apiBody {String} [publisher] Publisher name
 * @apiBody {Number} [rating] Game rating (0-5)
 * @apiBody {Boolean} [multiplayer] Multiplayer capability
 * @apiBody {Number} [price] Game price
 * @apiBody {String} [status] Game status (To Do, Doing, Done)
 * @apiBody {String[]} [categories] Game categories
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Updated game object
 */
router.patch("/:id", gamesController.modifyGame);

/**
 * @api {delete} /api/games/:id Delete game
 * @apiName DeleteGame
 * @apiGroup Games
 * @apiVersion 1.0.0
 *
 * @apiParam {Number} id Game's unique ID
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Deleted game object
 */
router.delete("/:id", gamesController.removeGame);

module.exports = router;