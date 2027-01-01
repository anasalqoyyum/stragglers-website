# Stragglers

Stragglers is a PC roguelite tactics game made in Unity. Lead four captains through five occupied regions to bring a broken army home. Your soldiers are your deck and your captains' health. Lose an archer and you can lose your ranged attack.

![Four carved captains at dusk on the Stragglers home page](docs/hero.jpg)

This repository contains the promotional website. The game enters private playtesting on 4 January 2027. There is no public download.

Meet the captains, follow the route past each boss and read enemy plans on a real battlefield. Try the attack forecast to see why moving two tiles can halve a counterattack.

![A battle in the Dead Wood with the enemy route, target and damage marked](docs/gameplay.jpg)

## Online trials

Everyone plays the same seed in each daily or weekly trial. The campaign works offline. The game uses these nine parts of AccelByte Gaming Services (AGS).

- **Identity** signs players in by device ID when they open Trials.
- **Extend Service Extension** replays the entire run on the server. Only this service can post a score.
- **Statistics** keeps scores in daily and weekly cycles.
- **Leaderboards** shows the top 100 and the player's rank.
- **Cloud Save** stores replays and ranked daily attempts. The weekly winner's company can return as an enemy in the Pass.
- **User Generated Content** lets players share battle puzzles by code.
- **Challenge** tracks daily contracts that pay Renown.
- **Achievements** records the tactical feats players unlock.
- **Game Telemetry** gives the developers battle results and recruitment choices to guide balance changes.

## Run the site

The site uses Astro 7, strict TypeScript, Oxfmt and Oxlint. Use Node.js 22.23.4 or newer and pnpm 10.33.0. The static site needs no game installation or AGS credentials.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm format` to format the source. Use `pnpm format:check`, `pnpm lint` and `pnpm check` to check formatting, lint rules and types. Run `pnpm build` to generate `dist/`, then `pnpm preview` to inspect the build and `pnpm preview stop` to stop it.

- `src/pages/index.astro` contains the landing page and controls.
- `src/` holds the landscape, journey and combat components, shared styles and source art in `src/art/`.
- `public/` holds fonts, icons, pennons, camp ambience and the share image.
- `docs/` holds the screenshots above.

## Deploy the site

The site runs on Cloudflare Workers as static files at [stragglers.anasalqoyyum.dev](https://stragglers.anasalqoyyum.dev). `cloudflare.config.ts` sets the Worker name and domain.

GitHub Actions checks every pull request and deploys each push to `main`. The workflow reads the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

To deploy from your machine, sign in once with `pnpm cf auth login`. Use `pnpm run deploy` because `pnpm deploy` is a built-in pnpm command.

```sh
pnpm run deploy
```

## Credits and licences

No licence has been granted yet for the site code or the game's original artwork.

The carved figures, Carver font, interface art and camp ambience come from Stragglers. The screenshots show the Unity game and the website. The site's forest is an original SVG.

- Sofia Sans Semi Condensed, © 2019 The Sofia Sans Project Authors, [SIL Open Font License 1.1](public/OFL.txt). The site uses Latin WOFF2 subsets.
- [KayKit](https://www.kaylousberg.com) terrain colours by Kay Lousberg, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- Ground markers use Lorc's [boots](https://game-icons.net/1x1/lorc/boots.html) and [wolf trap](https://game-icons.net/1x1/lorc/wolf-trap.html) under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The game removes the backgrounds and recolours the icons.
