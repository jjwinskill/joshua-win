# The Long Count at /skill/the-long-count/

The game is built from a pinned commit of [`jjwinskill/the-long-count`](https://github.com/jjwinskill/the-long-count) and copied into the site's build, the way Mahjitos is (`docs/adr/0002-mahjitos-from-a-pinned-public-repo.md`).

## Updating the game

1. Get the new commit's full hash from the game's `main` (`git ls-remote https://github.com/jjwinskill/the-long-count main`). Never pin a commit of a branch: its pull requests are squashed, and the branch's commits are gone after that.
2. On a branch, set `LONG_COUNT_REF` in `.github/workflows/ci.yml` to it, and add a change-log line to `docs/plan.md`.
3. Open the PR **with auto-merge off**. The session that runs the game's build merges it once the checks have passed (decision 65 in the game's `docs/decisions.md`).
4. After the deploy, check https://joshua.win/skill/the-long-count/ loads and plays. The production smoke test also checks that it's a 200 with `noindex`, the game's title, its licenses, and that it has no analytics beacon.

To roll back, open the same kind of PR with an earlier commit. Saved games are kept in the player's browser, and an older version can't read one that a newer version has saved, so only go back to a commit whose saved games have the same version (`UPGRADES` in the game's `src/progress/save.ts`).

## Rules

- Never commit the game's built files to this repository; the CI job builds them.
- The `the-long-count` job uses `npm`, because it builds the game's own repository with its own lockfile on a separate runner. Inside this repository, the pnpm rules (`docs/agents/pnpm.md`) still apply.
- The job sets `BASE_PATH`, because the game's addresses are absolute, and `SITE_ORIGIN`, for the picture in a link's preview.
- Never change the game's code here.
- Never name the game in a robots.txt.
- Keep the site's analytics beacon out of it: its About page says that it doesn't track you.
- Nothing on the site links to the game. Adding a link is Josh's call.

## Checking locally

1. Build the site: `pnpm build`.
2. Build the game at the pinned commit (`npm ci && BASE_PATH=/skill/the-long-count/ SITE_ORIGIN=https://joshua.win npm run build` in a checkout of `jjwinskill/the-long-count`), and copy its `dist/` into the site's `dist/skill/the-long-count/`.
3. Run `pnpm exec wrangler dev`, then open http://localhost:8787/skill/the-long-count/.
