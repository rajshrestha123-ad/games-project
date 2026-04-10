/**
 * Validates game data for POST and PUT requests
 */
const validateGame = (req, res, next) => {
  const {
    title,
    genre,
    platform,
    release_year,
    publisher,
    rating,
    price,
    status,
    categories
  } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.push("title is required and must be a non-empty string");
  }
  if (!genre || typeof genre !== "string" || genre.trim() === "") {
    errors.push("genre is required and must be a non-empty string");
  }
  if (!platform || typeof platform !== "string" || platform.trim() === "") {
    errors.push("platform is required and must be a non-empty string");
  }
  if (release_year === undefined || release_year === null) {
    errors.push("release_year is required");
  } else if (!Number.isInteger(Number(release_year)) || Number(release_year) < 1970 || Number(release_year) > new Date().getFullYear() + 1) {
    errors.push(`release_year must be a valid integer between 1970 and ${new Date().getFullYear() + 1}`);
  }
  if (!publisher || typeof publisher !== "string" || publisher.trim() === "") {
    errors.push("publisher is required and must be a non-empty string");
  }
  if (rating === undefined || rating === null) {
    errors.push("rating is required");
  } else if (Number.isNaN(Number(rating)) || Number(rating) < 0 || Number(rating) > 5) {
    errors.push("rating must be a number between 0 and 5");
  }
  if (price === undefined || price === null) {
    errors.push("price is required");
  } else if (Number.isNaN(Number(price)) || Number(price) < 0) {
    errors.push("price must be a positive number");
  }
  if (!status || typeof status !== "string" || !["To Do", "Doing", "Done"].includes(status)) {
    errors.push("status is required and must be one of: To Do, Doing, Done");
  }
  if (!Array.isArray(categories)) {
    errors.push("categories must be an array of strings");
  } else if (categories.some(cat => typeof cat !== "string" || cat.trim() === "")) {
    errors.push("all categories must be non-empty strings");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }
  next();
};

/**
 * Validates that the id param is a positive integer
 */
const validateId = (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID: must be a positive integer"
    });
  }
  req.params.id = id;
  next();
};

module.exports = { validateGame, validateId };
