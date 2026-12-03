// @vitest-environment node
import { expect, test } from "vitest";
import { type Game, Placement } from "@/lib/game";
import { GET } from "./route";

async function getGames(): Promise<Game[]> {
  const response = await GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/json");
  return response.json();
}

test("GET /api/games returns games with every field filled in", async () => {
  const games = await getGames();

  expect(games.length).toBeGreaterThan(0);
  for (const game of games) {
    expect(game.id).toBeTruthy();
    expect(game.name).toMatch(/[א-ת]/);
    expect(game.itemImageUrl).toMatch(/^\//);
    expect(game.route).toMatch(/^\//);
    expect(Object.values(Placement)).toContain(game.placement);
  }
});

test("GET /api/games includes the first-letter game", async () => {
  expect(await getGames()).toContainEqual({
    id: "first-letter",
    name: "האות הראשונה",
    itemImageUrl: "/games/first-letter.svg",
    placement: "floor",
    route: "/games/first-letter",
  });
});
