const request = require("supertest");
const app = require("../server");
const { resetGames } = require("../data/games");

beforeEach(async () => {
  await resetGames();
});

describe("GET /api/games", () => {
  test("returns all games", async () => {
    const res = await request(app).get("/api/games");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.count).toBe(res.body.data.length);
    expect(res.body.count).toBeGreaterThanOrEqual(20);
  });

  test("filters by genre", async () => {
    const res = await request(app).get("/api/games?genre=RPG");
    expect(res.statusCode).toBe(200);
    res.body.data.forEach((g) => expect(g.genre.toLowerCase()).toBe("rpg"));
  });

  test("filters by multiplayer true", async () => {
    const res = await request(app).get("/api/games?multiplayer=true");
    expect(res.statusCode).toBe(200);
    res.body.data.forEach((g) => expect(g.multiplayer).toBe(true));
  });

  test("searches by title partial match", async () => {
    const res = await request(app).get("/api/games?search=Legend");
    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0].title).toContain("Legend");
  });
});

describe("GET /api/games/:id", () => {
  test("returns game by id", async () => {
    const res = await request(app).get("/api/games/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(1);
  });

  test("returns 404 for missing id", async () => {
    const res = await request(app).get("/api/games/9999");
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test("returns 400 for invalid id", async () => {
    const res = await request(app).get("/api/games/abc");
    expect(res.statusCode).toBe(400);
  });
});

describe("POST /api/games", () => {
  const validGame = {
    title: "Test Game",
    genre: "Test",
    platform: "PC",
    release_year: 2025,
    publisher: "UnitTest",
    rating: 4.1,
    multiplayer: false,
    price: 9.99,
    status: "To Do",
    categories: ["Test", "Unit"]
  };

  test("creates game", async () => {
    const res = await request(app).post("/api/games").send(validGame);
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.title).toBe("Test Game");
  });

  test("validates required fields", async () => {
    const res = await request(app).post("/api/games").send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toBeDefined();
  });
});

describe("PUT /api/games/:id", () => {
  test("updates game fully", async () => {
    const res = await request(app)
      .put("/api/games/1")
      .send({
        title: "Legend of Heroes X",
        genre: "RPG",
        platform: "PC",
        release_year: 2024,
        publisher: "Alpha Games",
        rating: 4.8,
        multiplayer: true,
        price: 39.99,
        status: "Done",
        categories: ["Fantasy", "Story-Driven", "Single-Player"]
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe("Legend of Heroes X");
  });

  test("404 for nonexistent id", async () => {
    const res = await request(app).put("/api/games/9999").send({
      title: "Missing Game",
      genre: "Test",
      platform: "PC",
      release_year: 2025,
      publisher: "Test",
      rating: 4.0,
      multiplayer: false,
      price: 19.99,
      status: "To Do",
      categories: ["Test"]
    });
    expect(res.statusCode).toBe(404);
  });
});

describe("PATCH /api/games/:id", () => {
  test("partial update", async () => {
    const res = await request(app).patch("/api/games/1").send({ rating: 4.9 });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.rating).toBeCloseTo(4.9, 1);
  });

  test("400 no fields", async () => {
    const res = await request(app).patch("/api/games/1").send({});
    expect(res.statusCode).toBe(400);
  });
});

describe("DELETE /api/games/:id", () => {
  test("deletes game", async () => {
    const res = await request(app).delete("/api/games/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("404 for missing game", async () => {
    const res = await request(app).delete("/api/games/9999");
    expect(res.statusCode).toBe(404);
  });
});

describe("Unknown API routes", () => {
  test("returns 404 for unknown route", async () => {
    const res = await request(app).get("/api/unknown");
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
