---
status: accepted
---

# Mahjitos is built from a pinned commit of its public repository

Josh's Mah Jongg game, Mahjitos, is served at `/skill/mahjitos/` (G51). Its code lives in its own public repository, [`jjwinskill/mahjitos`](https://github.com/jjwinskill/mahjitos). That repository is exported there from Josh's private working copy, so its notes and private material stay local. This site's CI builds one pinned commit of it and ships the result with the site. Josh chose this on 2026-11-30.

## How it works

1. **The pin:** `MAHJITOS_REF` in `.github/workflows/ci.yml` is a full commit hash of `jjwinskill/mahjitos`.
2. **The build:** the `mahjitos` job checks out that commit on a runner of its own and runs `npm ci` and `npm run build`. The game's build typechecks, builds with Vite (relative asset paths) and checks that nothing private got in. The job uploads `dist/` as the `mahjitos` artifact.
3. **Into the site:** the checks job needs `mahjitos`. Right after `pnpm build`, it downloads the artifact into `dist/skill/mahjitos/`, then uploads the site's `dist` as before. From there, the gate, the deploy and the smoke test treat the game as part of the site.
4. **Serving:** the Worker needs no change. It already serves everything under `/skill/` from `dist/skill/`, with `noindex` on every response.
5. **Updating:** an update is a PR that bumps `MAHJITOS_REF`. Josh merges these himself, so they're opened with auto-merge off, an exception to G48. Rolling back is a PR that sets an earlier commit.

The how-to for agents is `docs/agents/mahjitos.md`.

## Why this way

- **One deployer:** the game gets no Cloudflare token, Worker or workflow of its own, so it can't overwrite the site, and production changes only when a site PR merges.
- **The same gate:** the game ships through the site's checks, deploy and production smoke test.
- **Its dependencies run apart:** the game's `npm ci` runs on its own runner, and the site job only downloads the built files. That keeps this workflow's rule: the build is uploaded before any other tool runs, so none can alter it.
- **Reusable:** another app under `/skill/<name>/` can follow the same pattern with its own job, pin and folder.

## Alternatives considered

- **Commit the built game into `public/mahjitos/`.** Simpler, and it would work with a private game repository, but every update commits a few megabytes of built files here, and the folder needs ignoring by Prettier and ESLint.
- **A second deployer:** a Cloudflare Pages project or a Worker of the game's own, routed at `/skill/mahjitos/`. It would need its own token and routes, and would mean two deploys racing for one site.
- **A git submodule.** It pins a commit just as well, but adds submodule handling to every checkout and to CI for one folder of built files.

## Consequences

- Site builds take a little longer: the `mahjitos` job runs before the checks job, about a minute.
- A site PR checks the game's build too. If the game's pinned commit stops building (say, a dependency is pulled from npm), site PRs fail until the pin moves.
- The game repository's history must never be rewritten, since this pin refers to its commits.
