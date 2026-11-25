# Little Learners

A Hebrew early-literacy web game platform for pre-readers. It is a multi-game platform: a main page (the owl's games room) lists the games, and each game is its own module on top of shared pieces (word bank, answer feedback, audio). Built for tablets in landscape.

- **`client/`**: Next.js web app (the games and the main page).
- **`server/`**: Express API. Not created yet (planned in LL-5); this README gets its commands then.

Work is tracked on the [Little Learners Trello board](https://trello.com/b/Wi3mUMVP/little-learners). Contributor and AI-agent workflow rules are in [`CLAUDE.md`](CLAUDE.md).

## Run the client

You need Node.js (a current LTS) and npm. From the repo root:

```bash
cd client
npm install
npm run dev
```

Open <http://localhost:3000>. The app is landscape-only: in a portrait window you see a "turn your device" screen, so use a wide browser window.

## Commands (run inside `client/`)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm test` | Run the unit tests once (Vitest) |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Production build |
| `npm start` | Serve the production build (run `npm run build` first) |
| `npm run dev:https` | Dev server over HTTPS (needs local certificates) |
| `npm run dev:wifi` | HTTPS dev server reachable from a tablet or phone on the same Wi-Fi (macOS) |

To try the app on a tablet or iPhone (HTTPS, install as an app, landscape lock), follow the setup in [`client/README.md`](client/README.md#https-on-the-home-wi-fi-tablet-and-iphone).

## Server

Coming with LL-5 (Express server setup). Its install, run and test commands will be added here.
