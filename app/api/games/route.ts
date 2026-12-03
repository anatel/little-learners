import { listGames } from "@/lib/server/games/registry";

export async function GET() {
  return Response.json(await listGames());
}
