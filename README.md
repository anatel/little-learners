# Little Learners

A Hebrew early-literacy web game platform for pre-readers. It is a multi-game platform: a main page (the owl's games room) lists the games, and each game is its own module on top of shared pieces (word bank, answer feedback, audio). Built for tablets in landscape.

It is one Next.js app at the repo root, holding both the web pages and the API.

Work is tracked on the [Little Learners Trello board](https://trello.com/b/Wi3mUMVP/little-learners). Contributor and AI-agent workflow rules are in [`CLAUDE.md`](CLAUDE.md).

## Run the app

You need Node.js (a current LTS) and npm. From the repo root:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The app is landscape-only: in a portrait window you see a "turn your device" screen, so use a wide browser window.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm test` | Run the unit tests once (Vitest) |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run lint` | Lint with ESLint |
| `npx tsc --noEmit` | Type check |
| `npm run build` | Production build |
| `npm start` | Serve the production build (run `npm run build` first) |
| `npm run dev:https` | Dev server over HTTPS (needs local certificates) |
| `npm run dev:wifi` | HTTPS dev server reachable from a tablet or phone on the same Wi-Fi (macOS) |

To try the app on a tablet or iPhone, follow [HTTPS on the home Wi-Fi](#https-on-the-home-wi-fi-tablet-and-iphone).

## Where code goes

| Where | What goes there |
| --- | --- |
| `app/` | Pages and components. |
| `app/api/<name>/route.ts` | API route handlers. Keep them thin. |
| `lib/server/` | Server logic in plain TypeScript, with no Next.js imports. |
| `lib/` (outside `server/`) | Types shared by the API and the pages, e.g. `lib/game.ts`. |
| `<name>.test.ts(x)` next to the code | A feature's tests. |
| `__tests__/` | Project-wide checks (scripts, manifest, icons, root styles). |

## Games list

`GET /api/games` returns the platform's games. To add a game, add an entry in `lib/server/games/registry.ts` and put its room item picture in `public/games/`.

## Landscape and install

- `app/manifest.ts` makes the app installable. On Android Chrome ("Install app"), the installed app opens full screen and is locked to landscape. Its icons are `public/icons/icon-192.png` and `icon-512.png` (maskable: the owl from `app/icon.svg` on a full sand square).
- Browsers can't lock orientation in a plain tab or on iPhone/iPad, so in portrait the root layout shows a "turn your device" screen (`app/components/RotateDevice.tsx`, pure CSS). Turning the device back shows the app again, with no reload.
- Installing on a real device over plain `http://` may only work as a shortcut; use the HTTPS setup below.

## HTTPS on the home Wi-Fi (tablet and iPhone)

Chrome only installs a real app (full screen, landscape lock) from a secure origin, and the iPhone's "Open as web app" needs HTTPS too. This sets up a locally trusted certificate with [`mkcert`](https://github.com/FiloSottile/mkcert).

1. **Find the laptop's Wi-Fi address**, e.g. `ipconfig getifaddr en0` on macOS (like `192.168.1.140`). The tablet and phone must be on the same Wi-Fi.
2. **Install mkcert** and create its local certificate authority (once per laptop):
   ```bash
   brew install mkcert
   mkcert -install
   ```
3. **Create the certificate** for that address (from the repo root; `certs/` is git-ignored, never commit it):
   ```bash
   mkdir -p certs
   mkcert -cert-file certs/cert.pem -key-file certs/key.pem 192.168.1.140 localhost
   ```
   Re-run this if the laptop's address changes.
4. **Install the root certificate on the Android tablet.** Find the file with `mkcert -CAROOT`, and send `rootCA.pem` from that folder to the tablet (USB, Drive, email). On the tablet: Settings → Security (or "Security & privacy") → More security settings → Encryption & credentials → Install a certificate → CA certificate → pick the file. (Menu names vary by Android version.)
5. **Install the root certificate on the iPhone.** AirDrop or email `rootCA.pem` to the iPhone and open it → "Profile Downloaded". Then Settings → General → VPN & Device Management → tap the profile → Install. Finally switch it on in Settings → General → About → Certificate Trust Settings → enable full trust for the mkcert root.
6. **Start the server** (from the repo root), with your address:
   ```bash
   DEV_HOST=192.168.1.140 npm run dev:https
   ```
   `DEV_HOST` lets the dev server accept requests from that address (`allowedDevOrigins`). Without it the phone or tablet gets the page's HTML but its JavaScript is blocked, so nothing is interactive.

   Shortcut (macOS): `npm run dev:wifi` does the same and finds the Wi-Fi address itself (`ipconfig getifaddr en0`). To use another address, set it first: `DEV_HOST=192.168.1.50 npm run dev:wifi`.
7. **Open** `https://192.168.1.140:3000` on the tablet or iPhone. There should be no certificate warning.
   - Android Chrome: menu → "Install app".
   - iPhone Safari: Share → "Add to Home Screen" → keep "Open as web app" on.

Keep `rootCA-key.pem` (in the `mkcert -CAROOT` folder) on the laptop only: anyone holding it can issue certificates your devices trust.
