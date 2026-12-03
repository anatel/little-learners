// @vitest-environment node
import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { listGames } from "./registry";

const publicDir = join(__dirname, "..", "..", "..", "public");

test("game ids and routes are unique", async () => {
  const games = await listGames();

  expect(new Set(games.map((game) => game.id)).size).toBe(games.length);
  expect(new Set(games.map((game) => game.route)).size).toBe(games.length);
});

test("every game's item picture exists in public/", async () => {
  for (const game of await listGames()) {
    expect(existsSync(join(publicDir, game.itemImageUrl)), game.id).toBe(true);
  }
});
