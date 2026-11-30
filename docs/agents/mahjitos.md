# Mahjitos at /skill/mahjitos/

The game is built from a pinned commit of [`jjwinskill/mahjitos`](https://github.com/jjwinskill/mahjitos) and copied into the site's build (G51, `docs/adr/0002-mahjitos-from-a-pinned-public-repo.md`).

## Updating the game

1. Get the new commit's full hash from `jjwinskill/mahjitos` (`git ls-remote https://github.com/jjwinskill/mahjitos main`).
2. On a branch, set `MAHJITOS_REF` in `.github/workflows/ci.yml` to it, and add a change-log line to `docs/plan.md`.
3. Open the PR **with auto-merge off**. Josh reviews and merges Mahjitos PRs himself (an exception to G48).
4. After the deploy, check https://joshua.win/skill/mahjitos/ loads and plays. The production smoke test also checks it's a 200 with `noindex` and the game's title.

To roll back, open the same kind of PR with an earlier commit.

## Rules

- Never commit the game's built files to this repository; the CI job builds them.
- The `mahjitos` job uses `npm`, because it builds the game's own repository with its own lockfile on a separate runner. Inside this repository, the pnpm rules (`docs/agents/pnpm.md`) still apply.
- Never change the game's code here. It's made in Josh's working copy, exported to `jjwinskill/mahjitos`, and only then pinned here.
- Nothing on the site links to the game yet. Adding a link is Josh's call.

## Checking locally

1. Build the site: `pnpm build`.
2. Build the game at the pinned commit (`npm ci && npm run build` in a checkout of `jjwinskill/mahjitos`), and copy its `dist/` into the site's `dist/skill/mahjitos/`.
3. Run `pnpm exec wrangler dev`, then open http://localhost:8787/skill/mahjitos/.
