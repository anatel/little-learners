import { type Game, Placement } from "@/lib/game";

// To add a game to the platform, add an entry here.
const games: Game[] = [
  {
    id: "first-letter",
    name: "האות הראשונה",
    itemImageUrl: "/games/first-letter.svg",
    placement: Placement.Floor,
    route: "/games/first-letter",
  },
];

// Async so the games can later come from a database without changing callers.
export async function listGames(): Promise<Game[]> {
  return games;
}
