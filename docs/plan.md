# Plan: joshua.win/skill

**This is a living document.** Every session reads it first. When a phase teaches us something that changes later phases, update this file in the same PR: edit the affected phases and add a line to the change log at the bottom. Large or hard-to-reverse changes also get an ADR in `docs/adr/`.

- **Sources:** strategy v1 in [`strategy/decisions.md`](strategy/decisions.md) (the S, P and N numbers) and [`strategy/strategy.md`](strategy/strategy.md). Planning decisions are below as G1, G2…; where they differ from the strategy, they win.
- **Vocabulary:** [`../GLOSSARY.md`](../GLOSSARY.md).
- **Work tracking:** each phase starts with `/to-spec`, then `/to-tickets` into GitHub Issues, with one milestone per phase. Tickets ship in small batches, one PR per batch with one commit per ticket (G38). Before merge, every PR gets an independent review: `/code-review` with fresh agents given only the diff and the ticket, told to look for what's wrong. Its findings go on the PR and are fixed or answered before the PR auto-merges (G21, G48). The one exception is a pure revert (G25).
- **Time:** there's no hours budget; the launch bar is what matters. When Josh's "too much work, too little substance" signal shows up, apply the cut list (S26) and ship.

## Status

| # | Phase | Status | At the end, you have |
|---|---|---|---|
| 0 | Planning | **done** | This plan, the glossary and the repo set up |
| 1 | Pipeline | **done** | A hello page at joshua.win/skill, noindexed, deployed on every merge with all checks running; mail to `@joshua.win` reaching Josh's Gmail |
| 2 | Lorem piece 1 and bake-off 1 | **done** (spec #27; Astro chosen, ADR 0001; #11 stays open for Josh's hello copy) | A lorem essay with the parade, the heavy page, the `/skill` home with cards that expand into the piece, and the framework chosen |
| 3 | Lorem pieces 2 and 3 | **done** (spec #51) | The lorem write-up as a chart playground, the heavy-treatment piece 3, the template sheet, and the *Too Loud a Solitude* cast drawn and walking |
| 3.5 | Reviewer and skills evaluation | **done** ([results](research/agent-practices/evaluation.md)) | Standards and skills tested with and without, keeping what measurably helps. No more than an hour, run by an agent without Josh (G49) |
| 4 | Style (bake-off 2) | not started | About 10 themes switchable on piece 1, the winner chosen, and the style guide |
| 5 | Content | not started | Josh's two pieces with their real treatments, the about page, the contact form, sending from `@joshua.win`, share images, RSS and the sitemap |
| 6 | Ship | not started | The launch bar met, the lorem pieces removed, noindex lifted: published |

---

## Phase 1: Pipeline

**Goal:** everything after this phase deploys itself, is checked automatically, and stays out of search.

- **Scaffold:**
  - Astro, with React for every component (G2)
  - TypeScript 6.0 strict, ESLint and Prettier (G15), pnpm 12 per [`agents/pnpm.md`](agents/pnpm.md), Node 26 LTS pinned for the project and CI with `devEngines.runtime` (G12, G14)
  - the folders: `src/pages/`, `src/layouts/`, `src/components/` (the shared library, free of framework APIs), `src/content/`, `content/lorem/`
- **Tests (G3)**, set up with one example each:
  - Vitest for unit tests
  - Vitest with Testing Library for component tests
  - Playwright for integration tests against the built site
  - `@axe-core/playwright` on every route
  - Lighthouse CI
- **CI/CD (G3):** GitHub Actions runs one fast job (G38, G48): build → typecheck and lint → unit and component tests → the noindex and axe specs in Playwright. A merge to `main` runs `wrangler deploy`.
- **Privacy (G24):** a small Worker in front of the static files gives every response an `X-Robots-Tag: noindex` header. A Playwright test checks it on every route (P7), and it was checked by hand on a preview. There's no gate: anyone who visits the domain can read the site.
- **Lorem is public too (G24):** from here on, every merge puts the lorem pieces and style tests on the live domain, noindexed.
- **Routing:** `joshua.win` 301s to `/skill` (S8); `www.joshua.win` 301s to the same path on the bare domain, and http to https (G19).
- **Cloudflare Web Analytics** on, through the manual beacon on production only (G18).
- **The AI line (S20):** `.claude/settings.json` `ask` rules on `Edit(/content/essays/**)`, `Edit(/content/write-ups/**)` and `Edit(/drafts/**)`. The leading `/` anchors them at the session's primary working directory, so start sessions at the repo root. Lorem lives in `content/lorem/`, which never prompts. They don't cover shell writes, so the CLAUDE.md rule still applies.
- **Drafts (P6, G5):** a private repo `joshua-win-drafts`, cloned into a git-ignored `drafts/` folder. The local dev server can render drafts; CI never sees them.
  - A draft's one-off components live in `drafts/` with its prose. Each documents its props and purpose at the top of its file, so a later agent can reuse it or promote it to `src/components/`. There's a promotion checklist.
  - Publishing a piece means moving its file, plus any one-off components, into the public repo in a PR.
  - **Backup (G22):** the private repo is the backup. Commit and push drafts to it often; every push is an offsite copy with full history.
- **Email (P4, G9, G27):** inbound Email Routing for the named addresses (G20), forwarding to Josh's Gmail, with a Gmail filter so they skip spam. Sending moved to phase 5. Josh does it in the dashboards, and the agent leads him through it step by step.
- **Exit:**
  - a merged PR deploys to joshua.win/skill
  - the hello page passes every check
  - noindex is verified on production and on a preview
  - mail to `hello@` arrives
- **Launch-bar items started:** Email (receiving only; sending is in phase 5), and the pipeline that Performance and Automated accessibility depend on.

## Phase 2: Lorem piece 1 and bake-off 1

**Goal:** the core reading experience exists, and the framework is settled for good.

- **The essay template:** complete, semantic, with no treatment.
- **The parade**, ported from [`demo/parade.html`](demo/parade.html) to React as the spec for its motion:
  - the walk cycle and the hip bow on the shared legs
  - clickable dots that peek on hover
  - the curtain call
  - the reduced-motion still state
  - the cast registry that maps each first mention to a cast member
  - the demo's code-drawn *Alice* figures as placeholders
- **The cast list:** whole-card links to each passage (S11).
- **The `/skill` home** (S9, S19): it leads with Josh, then big cards, newest first. Each card expands into its piece with a route transition (N1), per [`research/route-transitions.md`](research/route-transitions.md). `/skill/contents` is the plain list.
- **The heavy page (G31):** a lorem piece reached from its own card on `/skill`, with the parade, a three.js WebGL scene and an SVG chart of about 2,000 points. It's realistic heavy use, not a stress test.
- **Bake-off 1 (S2, G13, G28, G29), timeboxed to about a day:** the same pages built in Next.js as a static export, on a branch that never gets a PR.
  - **Gate (G29):** Next wins only if (a) it beats Astro by 20% or more on at least two of LCP, TBT and INP on the same page (the essay page or the heavy page), or (b) the card-expand transition works in Next and not in Astro. A metric where Astro's median is 0 counts as not beaten. Otherwise Astro wins. Josh may override. JS size and frame rate are reported, not scored.
  - **Analysis for Josh:** a full side-by-side on both builds, deployed as Worker Previews. It covers Lighthouse mobile runs (three each), the throttled scrolling, interaction and transition checks (three each), and the iOS Simulator in Safari for transition behaviour. If the results are inconclusive, Josh tries the previews on his real phone.
  - **Result:** Astro, in [`adr/0001-astro-over-next.md`](adr/0001-astro-over-next.md). The Next build is deleted.
- **No JS cap (G30).** Lighthouse CI adds the essay page and the heavy page, and JS size is reported. The throttled checks enforce INP, which Lighthouse can't measure.
- **Hooks lint (G32)** lands before the parade.
- **The transition (#45):** the card grows to fill the screen and becomes the page, with each piece of text moving to its place and the parade sliding up afterward. Josh checked it on his phone.
- **Exit:** the ADR is merged, #45 has landed, piece 1 and the heavy page pass every check on the winning framework, and the parade passes the interaction check (TBT, INP and CLS after the lazy JS loads).

## Phase 3: Lorem pieces 2 and 3, and the hand-made cast

**Goal:** stress-test the stack on diagrams, a heavy treatment and real drawings, with cheap prototypes rather than polish.

- **Treatment research first (S14):** refresh [`research/visual-treatments.md`](research/visual-treatments.md) using what piece 1 taught us. It feeds pieces 2 and 3.
- **The write-up template,** on its own route, `/skill/write-ups/<slug>/`, with the same card transition (G36).
- **Lorem piece 2, the chart playground (G6, G7):** prototypes of ways to show the creative-iteration skill's steps and orchestration: which agents spin up and down, and what each does.
  - **Ideas to try:**
    - the umbrella carousel for the fan-out: clicking twists a panel forward and expands only that one (N5)
    - a scroll-driven robot whose open cranium catches a falling brain, snaps shut and switches on
    - a pixel-art battle in which the orchestrator pits ideas against each other down to the menu
    - a static Mermaid version of each, as the floor that can ship (committed as rendered SVGs, G40)
  - **"Quirky" means delightful:** fun on top of something that reads clearly at first glance. The check for every chart: a reader who ignores the animation still gets the point.
  - **The run file:** every chart reads its content from one file listing the stages, agents, cards and counts, filled with generic placeholder names. The skill is still changing (v1 isn't settled), so the format must expect stages and agents to be added, removed and made configurable.
  - **Accessibility:** moving charts follow the S16 pattern (an `aria-hidden` visual, a visually hidden list, real buttons, and a snap instead of a spin under reduced motion).
  - Card Arm Flow is a visual reference for shape only. Its labels never enter this repo.
- **Lorem piece 3:** a heavy treatment with its own font, in MDX. The MDX verdict (S15): it holds (G39).
  - **The text spiral (Josh's idea):** a section of 3 to 4 paragraphs that sinks into a spiral as you scroll, like the vertigo in Hitchcock's *Vertigo* or the spirals tied to hypnosis. It applies only to that part of the piece. It's the Swirl pattern from the phone prototype, unchanged, on Canvas 2D (G35).
    - **The motion:** scrolling down curls the previous text upward and around, smaller as it goes, so it looks like it's sinking into the middle. The next sentence appears in normal text below it, then gets rolled in too.
    - **The way out:** past the section, the finished spiral stays in the page's flow and scrolls away with it, and the rest of the piece scrolls as normal.
    - **What changes from the prototype:** only what shipping needs. It cleans up across page swaps, uses the piece's font, and loses the switcher bar.
    - **Accessibility:** the text stays real and readable to a screen reader, and under reduced motion or with no JS it's plain paragraphs.
    - **After V1:** iterating on the pattern, and making it a reusable, configurable component whose text and settings come from the piece, both wait until V1 has shipped. Josh's notes from the phone test are in #51.
- **The template sheet (P5):** a printable page with a fixed box and a hip line that matches the shared legs' hip.
- **The first hand-made cast (S7, G8):** the *Too Loud a Solitude* cast, drawn by Josh on the template sheet:
  - a crumpled sheet of paper (the intro)
  - Haňťa
  - the giant new hydraulic press at Bubny
  - a glass of milk for the milk-drinking Socialist Labour brigade

  Josh draws and an agent traces (G37): hand-cleaned SVG and a hand-tuned walk, with Josh approving each cleaned SVG. The steps and tools are in [`cast/README.md`](cast/README.md). It replaces *Alice* on piece 1. Rig automation (P3) waits until this works.
- **Exit:** both pieces pass every check; the playground has at least one prototype of each idea above; piece 3 has the Swirl, unchanged, and Josh has checked it on his phone; the cast walks and bows on piece 1; Josh says the hand-made cast looks right; and a checkpoint passes.

## Phase 3.5: Reviewer and skills evaluation

**Goal:** know which standards and skills change what an agent does, and drop the rest. Josh asked for this after phase 3's retro, because the reviewer had no standards to enforce. A model leans on its training data, so the likeliest gains are where our versions are newer than that data.

- **Time-box:** one hour, run independently. Josh reads the result, not the process.
- **Method:** a paired baseline, per Anthropic's guidance ([`research/agent-practices/skills-placement.md`](research/agent-practices/skills-placement.md)): fresh agents, the same prompt with and without the guidance, checkable assertions, and evidence for each pass.
  - **Reviewer:** run on real phase 3 commits whose bugs a later review found. Score how many it catches and what noise it adds.
  - **Stack traps:** coding prompts that invite an out-of-date habit, compared across no guidance, a skill, and a pointer in `CLAUDE.md`.
- **Iterate:** a few rounds. Change the wording, or bring in a skill or hook, only where a run fails in a way you can name.
- **Judge by research:** primary sources and respected practitioners over the agent's own assumptions.
- **Exit:** the results are in `docs/research/agent-practices/evaluation.md`, what didn't help is removed, and retro's next run can repeat the method.

## Phase 4: Style (bake-off 2)

**Goal:** the house look, chosen by trying it.

- **The run (P2):** a new creative-iteration run designs about 10 styles. It starts after all three lorem pieces exist (G1).
- **Themes:** the top contenders become dev-only switchable themes on piece 1, checked against pieces 2 and 3. Josh picks the winner.
- **The style guide:** the winner sets every token category in strategy §4. One page documents them, and CI gains contrast checks for every theme and subset/`font-display` checks for every extra font.
- **Exit:** the style guide's definition of done (S22) is met on the lorem pieces.
- **Cut list:** the 10-style run is third on it (S26). If cut, Josh picks a style directly.

## Phase 5: Content

**Goal:** the two launch pieces exist, in Josh's words.

- **Josh writes** the creative-iteration write-up and the *Too Loud a Solitude* essay in `drafts/`. Agents help only when he asks (S20).
- **Real chart content:** the contrived creative-iteration run on v1 replaces the playground's placeholder run file. The chart work depends on v1's structure. If v1 isn't ready, static Mermaid ships.
- **Treatment checklists:** each piece gets a short one, written before its treatment work starts. That's the "Flair done" definition (S22).
- **Casts:** the write-up's cast, if it has one, is drawn. Rig automation (P3) happens here only if it's still worth it; it's second on the cut list.
- **The about page (S23):** a LinkedIn link, a "what I've worked on" paragraph, and an invitation to ask for a tailored résumé. It depends on the LinkedIn overhaul (N6). The contact-form Worker comes with it, with Turnstile.
- **Also:** share images rendered from each cast (PNG), RSS, the sitemap, the `/skill/essays/` index and a custom 404 (G33).
- **Sending from `@joshua.win` (G27):** Resend, DMARC at `p=none`, and a reply path. Gmail's "Send as" has probably ended by now, so check it first; Thunderbird is the fallback (P4).
- **Exit:** both pieces are finished in `drafts/` (they stay out of the public repo until publishing, G22), their treatment checklists are done, the about page and contact form work end to end, and a reply from `@joshua.win` passes SPF and DKIM.

## Phase 6: Ship

**Goal:** publish.

The real pieces stay out of this public repo and out of CI until step 5 (G22).

1. Walk the launch bar (S22): performance, axe, the manual keyboard and VoiceOver pass, reduced motion, email, the style guide, treatment checklists and feedback. Until step 5, CI can't see the pieces, so run the automated checks on them locally against a soft-launch build.
2. Soft-launch deploy: from Josh's machine, an explicit local build that includes `drafts/`, deployed with `wrangler deploy`. Anyone who visits the domain can read it (G24), so Josh decides here whether that's acceptable for real pieces. Build it with `PUBLIC_CF_ANALYTICS_TOKEN` set, or readers won't be counted. Then copy both games into `dist/skill/` (step 2 of "Checking locally" in `docs/agents/mahjitos.md` and `docs/agents/the-long-count.md`), or their pages go missing from the live site. CI's deploy on merge to `main` would overwrite it with a build that has no pieces, so add a pause (a repository variable in the deploy job's `if`), or merge nothing to `main`, until step 5.
3. Soft launch: send the URL to 3–5 readers, then triage every comment as fix, won't fix or later, and do every fix.
4. Remove the lorem pieces, including the heavy page (G31).
5. The publishing PR: move the pieces and their one-off components into `content/`, and lift noindex, all together (and consider adding HSTS), so the pieces enter the public repo only in that PR. CI's checks now cover them. Merging it publishes the site.
6. After publishing: the URL goes on the résumé and LinkedIn Featured, with one plain LinkedIn post per piece.

---

## Planning decisions (G)

| # | Decision | Differs from strategy? |
|---|---|---|
| G1 | Six build phases as above. The style run comes after **all three** lorem pieces (Josh: "after our lorem ipsums are in place"). | P2 said after piece 1 |
| G2 | Scaffold in Astro, the stated default. Next is built only as the bake-off challenger. React Router was considered and left out: like Next, it hydrates every page. | |
| G3 | GitHub Actions for CI/CD and the test stack in phase 1. Previews are on demand (G26). | |
| G4 | **Reversed by G24.** A secret invite link (cookie, checked by a Worker) instead of Cloudflare Access. Access's one-time code always needs an email address; Josh wants first readers to get in without one. | P8 offered an embargo or Access |
| G5 | Drafts in a private repo cloned into a git-ignored `drafts/`; a draft's one-off components stay private with it and are documented for reuse. | Settles P6 |
| G6 | The lorem write-up is a chart playground of cheap prototypes. "Quirky" means delightful and easy to follow. | |
| G7 | Charts read a run file with placeholder names; real names come from v1's contrived run. Making the skill itself configurable is the skill repo's work. | |
| G8 | The first hand-made cast is *Too Loud a Solitude* (the four members above), used as piece 1's placeholder parade. | S4 used *Alice* as the example |
| G9 | Email through the dashboards, led step by step: receiving in phase 1 and sending in phase 5 (G27); the contact form in phase 5. | |
| G10 | Josh's Gmail address was replaced with `[my Gmail]` in the repo copy of S24, at his request. | |
| G11 | The plan is a living document (this file); CLAUDE.md points every session here. | |
| G12 | pnpm 12 with its supply-chain defaults kept on, plus `trustPolicy: no-downgrade` (see `agents/pnpm.md`). Node 26 LTS everywhere; Josh's machine was upgraded on 2026-10-29. | |
| G13 | A concrete gate for bake-off 1, which Josh can override, with a full side-by-side analysis. Its metrics are changed by G29. | Sharpens S2 |
| G14 | Node is pinned with pnpm's `devEngines.runtime`, not `.nvmrc`: one source of truth that pnpm enforces locally and pnpm/setup reads in CI. The pin is an exact version, because CI installs Node from it rather than from the lockfile. | Settles the phase 1 open item |
| G15 | TypeScript 6.0, not 7: TypeScript 7.0 has no programmatic API yet, and `astro check` and typescript-eslint need 6. Lint is ESLint with typescript-eslint, the Astro plugin and jsx-a11y. Revisit TypeScript when 7.1 ships its API. | |
| G16 | Previews are open (Josh's call). They carry noindex, and anyone with a preview URL can read that build. | |
| G17 | Previews use Cloudflare's Worker Previews (`wrangler preview --name <name>`), which Cloudflare now recommends over Version URLs for PR testing. Previews don't inherit production vars or secrets. | |
| G18 | Web Analytics uses the manual JS beacon, on production only. Cloudflare's docs don't say whether automatic setup works on Worker-served HTML. | |
| G19 | `www.joshua.win` 301s to the bare domain as a second custom domain on the same Worker, keeping its path (Josh: keep paths so missing pages reach the real 404 "instead of 301-ing everything"). `www.joshua.win/` lands on `/skill/`. Public hosts are https-only: the Worker upgrades http itself. | Adds to S8 |
| G20 | Phase 1 email covers `hello@`, `josh@`, `gatekeeper@` and `keymaster@`. The hello page stays lorem until Josh writes it. | |
| G21 | Every PR gets an independent, adversarial review by fresh agents before merge (see Work tracking). G48 lets the PR merge itself once it's answered, and G50 sets how it runs. Added after the scaffold PR merged with only its author's checks and CI. | |
| G22 | The real pieces stay private until publishing: in `drafts/` and its private repo, which is also their backup. The soft-launch deploy is built and deployed locally from Josh's machine, and they enter this public repo only in the publishing PR (Josh: "Let's keep them private."). Since G24, the deployed soft launch isn't private: only the repo is. | Changes phases 5 and 6 |
| G23 | No zone-level noindex rule (it would outlive publishing). | |
| G24 | **No invite gate.** Anyone who visits the domain can read the site, and noindex keeps it out of search. Josh only wanted cover while testing designs and before content, and "our whole secret strategy is probably overkill". The gate, its secret and placeholder page, and the HSTS and log settings that existed for it are gone. | Reverses G4 |
| G25 | A PR containing only GitHub's revert of an already reviewed PR skips the independent review of G21, to save time in an incident. | Exception to G21 |
| G26 | **Previews run on demand from Josh's machine, with no CI token.** A token that PR branches can reach could also overwrite production, which would undo the `main`-only rule for deploys (Josh: "do we really need a separate token if that token can also overwrite main?"). Revisit with a trusted workflow if on-demand gets annoying. | Changes G3 and G17 |
| G27 | Phase 1 email is receiving only. Sending moves to phase 5, because the reply path needs Thunderbird, which Josh wants only once there's enough mail to warrant it. It stays on the launch bar. | Changes G9 and phase 1's exit |
| G28 | The Next build lives on a branch with no PR, in its own folder with its own manifest, lockfile and supply-chain settings. Both builds are compared as deployed Worker Previews. Josh's bar: "we are able to compare the two in a deployed context" and it "sets us up properly to remove one when we choose the other". | Settles S2's setup |
| G29 | The gate scores LCP, TBT and INP, with both beaten metrics on the same page (the essay page or the heavy page), and a metric where Astro's median is 0 counts as not beaten. JS size is out of the gate, but Josh still gets it in the report. | Changes G13 |
| G30 | **No JS cap**, unless there's a specific reason for one (Josh: "our goal here is not to ship as little js as possible, our goal is to have good UX, which we can attain within acceptable performance criteria"; "Only use a cap if we have a specific reason to."). This also applies where S22 says "passes S1". The LCP, CLS and TBT lines stay, and INP ≤ 200 ms is added through the throttled checks. A page may have its own limit only with Josh's OK and a recorded reason, for a minor miss that buys an especially good visual. | Reverses S1's JS cap |
| G31 | The heavy page stays on the winner until phase 6 as the performance canary. It's realistic for an essay or write-up, not a stress test. | |
| G32 | Hooks lint uses `eslint-plugin-react-hooks` and the leak rules from `@eslint-react/eslint-plugin`, as errors, with `--max-warnings 0`. Josh approved one `trustPolicyExclude` entry, exactly `semver@6.3.1`. | Adds an exception to G12 |
| G33 | Pagination waits until there are 11 pieces. The `/skill/essays/` index and a custom 404 move to phase 5. | Defers part of S9 and S8 |
| G34 | Astro's `<ClientRouter />` runs the card transition, not native cross-document transitions. Chrome on iOS jumps on any full-page navigation, with or without a transition, and in Josh's phone test same-document navigation avoided it everywhere except Chrome's own back arrow (`docs/research/ios-chrome-view-transitions.md`). Astro's bug #18377, where Back leaves the site in Chrome on iOS, is still open: it didn't appear in that test, but check it after each upgrade. It adds about 5.7 KB gzipped to every page, and turns on prefetching on hover. Josh: "The delight of the transitions is very important in an application that showcases my FE talents". Revisit if browsers fix the jump. | Reverses the "no `<ClientRouter />`" call in `docs/research/route-transitions.md` |
| G35 | **The spiral goes in unchanged.** The Swirl pattern goes into piece 3's treatment as it stands (Josh: "let's just incorporate the spiral pattern unchanged into the heavy treatment"). All iteration, and making it reusable, waits until after V1 ships. Phase 3's exit needs the Swirl on piece 3 and checked on Josh's phone, not a further round of design. | Changes phase 3's "configurable" spiral |
| G36 | Write-ups get their own route, `/skill/write-ups/<slug>/`, with the same card transition as an essay. | |
| G37 | **Josh draws, an agent traces.** Photos stay outside the repo, and Josh approves each cleaned SVG. | Sharpens S7's hand-made step |
| G38 | (G48 changes what's in **Checks** and how PRs merge.) **Swift by default, thorough at checkpoints.** One required CI job, **Checks**, runs on every PR and before every deploy, in about two minutes: typecheck, lint, format, unit tests, build, Playwright and axe, and one Lighthouse run of the heavy page. A **checkpoint** adds Lighthouse on every page, three runs each, and the throttled checks. It runs at the end of each phase and on a PR that touches the transition, the Worker, CI or the deploy, or upgrades Astro, React or Wrangler. Tickets ship in small batches, one PR per batch with a commit per ticket, and those risky changes get a PR of their own. Agents start the next ticket once one is pushed, Josh signs off motion on previews from local builds, and PRs merge without waiting for each other's deploys. The independent review and Josh's OK stay. Josh: "We need that level of thoroughness only at specified checkpoints, like the completion of each phase." | Changes "each ticket gets a PR", and moves S1's and G30's Lighthouse and INP lines from every PR to checkpoints |
| G37 | **Josh draws, an agent inks.** An agent traces or redraws each body from his drawing, and Josh approves it. A photo goes in `docs/cast/photos/` once its cast is public, with its metadata removed (changed 2026-11-02: photos were kept out, until Josh wanted them as proof the cast is hand-drawn). | Sharpens S7's hand-made step |
| G38 | **Swift by default, thorough at checkpoints.** One required CI job, **Checks**, runs on every PR and before every deploy, in about two minutes: typecheck, lint, format, unit tests, build, Playwright and axe, and one Lighthouse run of the heavy page. A **checkpoint** adds Lighthouse on every page, three runs each, and the throttled checks. It runs at the end of each phase and on a PR that touches the transition, the Worker, CI or the deploy, or upgrades Astro, React or Wrangler. Tickets ship in small batches, one PR per batch with a commit per ticket, and those risky changes get a PR of their own. Agents start the next ticket once one is pushed, Josh signs off motion on previews from local builds, and PRs merge without waiting for each other's deploys. The independent review and Josh's OK stay. Josh: "We need that level of thoroughness only at specified checkpoints, like the completion of each phase." | Changes "each ticket gets a PR", and moves S1's and G30's Lighthouse and INP lines from every PR to checkpoints |
| G39 | **MDX holds up (the S15 verdict).** A one-off sits in a sentence of piece 3, hydrates, and cleans up across swaps. The drafts guard, the mentions check and the build all hold. So the heavy page's figures are components in its prose and the empty markers are gone, and drafts may use MDX. No ADR, since the plan asks for one only if MDX gets in the way. The one cost: an MDX entry has no rendered HTML at build time, so the mentions check reads a small Sätteri plugin's list of mentions instead, and a first mention must be written in the `.mdx` itself, not inside a component. | Settles S15 |
| G40 | **The Mermaid floor is committed as rendered SVGs,** not rendered at build time. Rendering needs a browser (the research found rehype-mermaid's server strategy needs Playwright, and its other strategy renders on the client), and the floor shouldn't make every build need one. `pnpm charts` renders from the run file. Each SVG drops Mermaid's stylesheet and colors, and `src/styles/run-charts.css` colors it with the page's variables, so one file works in both themes. Each records a hash of its Mermaid text, and a unit test fails if the run file has moved on or a label is missing. | Departs from S16's build-time rendering, as the spec allows |
| G41 | **The robot is CSS only, with no client directive,** so "lazy-loaded" means it has no JavaScript to load, and it even moves with JavaScript off. The research's `view()` timeline runs on a tall track with a sticky stage (170svh), because a figure scrolling past gave one flick for the whole joke. Each moving part is its own small SVG, since a browser can only run an animation off the main thread on an element's own layer. | Adds the sticky stage to the research's plan |
| G42 | **The battle is a pure function of one tick,** drawn as a few SVG paths at 15 frames a second, not rects animated with `steps()`. Hit-stops, staggered knockouts and stepping between rounds all come from that one number, the server renders the still state (the menu), and it's testable. It has its own 3×5 pixel font, which reads accents as plain letters. | Departs from the research's `steps()` |
| G43 | **The carousel runs on a small spring in JavaScript,** not CSS 3D with transitions. Each panel's twist depends on where it is on the ring, so that panels never show their backs, and a transition would spin one the long way as it passes the back. It keeps the research's real buttons over the panels, and snaps under reduced motion. Panels are placed flat with their own perspective rather than in a shared 3D scene, so there's no 3D stacking to go wrong. | Departs from the research's CSS 3D |
| G44 | **A treatment font stops at the card's text.** Piece 3's title stays in the house font, and Bricolage Grotesque starts below the card's text. Trying it on the title harmed the transition in the iOS Simulator, every time: the title crossfades between the card's copy and the page's, so two different fonts flew as a double image for the whole 380 ms, and on a first visit (font held back 400 ms) it also landed in the fallback, then swapped to the real font about a second later and narrowed by 3%. The new page only asks for the font at the swap, so a preload on the piece can't help, and fetching it earlier would make the home page pay for it, which it doesn't now. Phase 5's treatments should follow this, or solve it in the transition's own code first. | Settles what research #52 left untested |
| G45 | **The Swirl on a wide screen draws in the reading column.** The prototype only ever ran on a phone, where its stage is the whole screen, and its numbers depend on that width. So the stage runs to the screen's edge on a phone, as in the prototype, and is the reading column (672 px) on a wide screen, which caps the coil at its existing 130 px radius. No value changes. | Settles what G35 left open for desktop |
| G46 | **A card's page is fetched ahead of time, and Back gets a workaround.** The router must fetch a page before its transition can start, about half a second after a tap on a phone. So cards in view, and the way home from a piece, are fetched ahead of time and held in memory for up to 30 minutes, and Astro's hashed files are cached outright. A script adds the history entry during the tap, for Astro's #18377, and comes out when Astro ships its fix. | Sharpens G34 |
| G47 | **The carousel has one panel per sub-agent, nine by default, and it launches them.** The ring used to hold the stages, with agents inside a panel. Josh expected to see the sub-agents launched: "something like 9 sub agents getting launched in orchestration". They go out from the hub one after another as it comes into view, and the first opens last. The run file's placeholder counts now total nine, and panels read the default count. Josh then asked to ditch or rethink the canopy, so it's gone: each agent has one rib in its stage's color, and the open one's stands out. A sideways drag or swipe turns the ring, and up and down still scroll the page. | Josh's review of the live prototype |
| G48 | **Auto-merge by default, on selected tests.** A PR arms auto-merge once `pnpm check:selected` passes locally and its independent review is answered. **Checks** keeps the mechanical checks and the noindex and axe specs, and every merge still deploys. All of Playwright moves to the checkpoint, with Lighthouse. A one-way door, a transition change or anything Josh asks to see first still waits for him. Revisit at launch, since this assumes the site isn't live in earnest. | Josh, after phase 3's retro; changes G21's and G38's merge steps |
| G49 | **Skills stay in `.claude/skills/`, with `CLAUDE.md` as the only always-loaded file.** Claude Code doesn't read `.agents/skills` or, beside a `CLAUDE.md`, `AGENTS.md`. Judgement calls live in `CODING_STANDARDS.md`, for the reviewer. Facts newer than a model's training data live behind a `CLAUDE.md` pointer, because a skill alone may not fire. New guidance needs a failed baseline first. | Josh's request after phase 3's retro; [research](research/agent-practices/skills-placement.md) |
| G50 | **Reviews run on Opus, report every finding, and keep them until disproved.** The `code-review` skill starts fresh subagents, never forks, leaves out the author's summary and sets no limit on findings. A defect needs a fix, a follow-up or a quoted refutation (`CODING_STANDARDS.md`). Extra rounds, more agents and routine mutation testing were weighed and left out to protect speed and tokens: one 1,800-task benchmark reports 2.8% to 4.7% better results for 3.7x to 5.6x the cost from multi-agent setups. An exception to G49's failed baseline: this went in without a rerun. The skill comes from `mattpocock/skills`, so reapply this after an update. | Josh, after phase 3.5; [benchmark](https://arxiv.org/html/2610.13668v1) |
| G51 | **Mahjitos, Josh's Mah Jongg game, is served at `/skill/mahjitos/`, built from its own public repository.** CI builds `jjwinskill/mahjitos` at the commit pinned in `MAHJITOS_REF` on a runner of its own, and the checks job copies the result into `dist/skill/mahjitos/` before it uploads the site, so the game ships through this gate, deploy and smoke test with no deployer of its own. Updating it is a PR that bumps the pin, with auto-merge off: Josh merges those himself. No link from the site yet. See `docs/adr/0002-mahjitos-from-a-pinned-public-repo.md` and `docs/agents/mahjitos.md`. | Adds a route outside S9's list |
| G52 | **The Long Count, Josh's card-counting game, is served at `/skill/the-long-count/`, built from its own public repository, the way Mahjitos is.** The pin is `LONG_COUNT_REF`, with a build job, a folder and a smoke check of its own. Updating it is a PR that bumps the pin, with auto-merge off. The session that runs the game's build merges it once the review is answered and the checks have passed. Nothing on the site links to it, and it's never named in a robots.txt. See `docs/adr/0002-mahjitos-from-a-pinned-public-repo.md` and `docs/agents/the-long-count.md`. | Josh, in decisions 46 and 65 of the game's `docs/decisions.md`; adds a route outside S9's list; an exception to G48 |

## Change log

- 2026-10-29: plan v1 written from the planning grill (G1–G13).
- 2026-10-29: phase 1 spec (issue #1) added G14–G20 (the Node pin, TypeScript 6 and ESLint, ungated Worker Previews, the manual analytics beacon, the `www` redirect, the email addresses). Phase 1 marked in progress.
- 2026-10-29: the review of the scaffold PR made G14's pin an exact version, and added G21 (independent review on every PR, in Work tracking).
- 2026-10-29: the Worker PR (#3) changed G19: `www` keeps its path instead of always landing on `/skill/` (Josh's call after review), and the Worker upgrades http to https on public hosts.
- 2026-10-30: the invite gate's review (#4) raised an open question at phase 6 step 2: the public repo exposes real pieces before the gate lifts.
- 2026-10-30: G22 answers that question: the pieces stay private until publishing, the soft-launch deploy is local, and the drafts repo is the backup. Phase 5's exit and phase 6's steps changed to match.
- 2026-10-30: the production deploy (#6) added G23: HSTS, no zone-level noindex, no Workers Logs. Phase 6 should consider raising HSTS.
- 2026-10-30: G24 removes the invite gate before anything deployed (Josh's call), reversing G4 and cutting G23 to its noindex rule. The first deploy is now the first merge. Phase 6's soft launch isn't private on the site, and Josh decides at step 2 whether that's enough.
- 2026-10-30: the first deploy failed because Cloudflare refused `assets.base_path` for this account (code 100343). Astro now builds into `dist/skill/`, so #7's previews and #5's Lighthouse should expect that layout.
- 2026-10-30: a rollback test (#18, #19) proved both the Cloudflare rollback and the GitHub revert. The steps are in `agents/local-dev.md`, and G25 exempts pure reverts from G21.
- 2026-10-30: the drafts PR (#9) keeps drafts to `.md` until phase 3's MDX decision (S15), since one-off components need MDX. Phase 6's soft-launch build must add its switch in `src/content.config.ts`.
- 2026-10-30: the axe and Lighthouse PR (#5) measures only the home page. Phase 2 should add the essay page to `lighthouserc.cjs` when it sets the JS cap.
- 2026-10-30: G26 replaces a preview on every PR with on-demand previews, so #7 adds no CI job or token. `preview_urls` is on in production, which also makes Version URLs public.
- 2026-10-30: phase 1 done. G27 moves sending from `@joshua.win` to phase 5, with its exit check. #11 (the hello copy) stays open and never blocked phase 1.
- 2026-10-31: phase 2 spec (#27) added G28–G33: the bake-off on a no-PR branch and deployed previews, the new gate (changes G13), no JS cap (reverses S1's), the heavy page as canary, hooks lint and deferred scope. Phase 2 marked in progress.
- 2026-10-31: the transitions research (#28) found Next's morph doesn't run on browser back, in Chromium or iOS Safari, while Astro's does. #35 reports this instead of requiring it. Going back after scrolling down an essay is untested, so #32 and #35 must check it.
- 2026-10-31: the home page (#32) found the morph flies in from over 6,000 px away when going back from far down an essay. A small script in the layout crossfades off-screen elements instead, so the transition isn't quite JS-free. Josh asked to keep building with Cloudflare previews and review the pages visually as they land.
- 2026-10-31: Josh asked for each piece of the card's text to move to its place instead of fading, so both bake-off builds were measured with that transition (#45). The rest of #45 (the card filling the page, the parade's entrance, the movement on his phone) must land before phase 2 ends.
- 2026-10-31: phone tests in Chrome on iOS found the jump comes from full-page navigation itself, so G34 moves the transition to `<ClientRouter />`. Scripts and islands now live through page swaps, so later phases' effects must clean up on unmount and have a test that reaches them from another page.
- 2026-10-31: Josh chose Astro (ADR 0001), and the Next build is deleted. Phase 2 stays open until #45 lands, which Josh asked for before the phase ends. Phase 3 can start planning from Astro with `<ClientRouter />`, and its pieces must clean up across page swaps.
- 2026-10-31: the heavy page (#34) marks its figures with an empty element in Markdown until phase 3's MDX decision (S15). If MDX wins, the figures become components in the prose and the marker goes. Phase 6 removes the page with the lorem pieces.
- 2026-10-31: the transition (#45) landed, and phase 2 is done. Essay pages are now the card's color. A piece's treatment must work on that background, and its parade must stay out of the transition until the card has landed. Chrome's back arrow on iOS still jumps before morphing, which comes from the browser.
- 2026-10-31: a retro on phase 2 added merge steps and a way to check motion to `agents/local-dev.md`. Phase 3's moving charts should use the contact-sheet check and go to Josh's phone for sign-off.
- 2026-10-31: Josh added a scroll-driven text spiral to piece 3, so a treatment now has to drive one section from the scroll position while the page scrolls normally. Phase 3's exit includes it.
- 2026-11-01: phase 3 spec (#51) added G35–G37 (the Swirl goes in unchanged, write-ups get their own route, Josh draws and an agent traces), and phase 3 is in progress. #52 refreshed the treatment research: Firefox 159 shipped scroll-driven animations and Safari 26.4 threads them, so piece 2's robot can try CSS only, once a phone check shows how `view()` behaves as the iOS toolbar collapses. Its recommendation for piece 3 keeps the card's text in the house font, so the new font can't disturb the transition.
- 2026-11-01: G38 cuts CI to one job of about two minutes, and moves the full Lighthouse runs and the throttled checks to checkpoints, at the end of each phase and on risky PRs. Each phase ends with a passing checkpoint. Phase 3's remaining tickets ship as #53 and #57, then #54 to #56, then #58 and #62, then #60 and #61.
- 2026-11-01: piece 3 (#57) settled MDX in its favor (G39), using @astrojs/mdx 8.1.2 and Astro 7.4.4's default Sätteri processor, which has its own plugin API rather than remark's. Piece 3 is plain, for #58 and #62 to build on, and its one-off lives in `content/lorem/one-offs/`, the way a draft's lives in `drafts/`. Later phases can put components straight in a piece's prose. The Swirl's paragraphs can be MDX children, as the research recommends. Phase 6's soft-launch switch in `src/content.config.ts` now has `.mdx` drafts to carry.
- 2026-11-01: the write-up template (#53) moved everything shared into `src/layouts/Piece.astro`, and a piece's frontmatter now says its `kind`. The run file is `src/content/run.json`, with the rules in `src/lib/run.ts`: moving charts should take `run` from `src/lib/run-file.ts` and fail the same way. After changing it, run `pnpm charts` and commit the SVGs (G40). Phase 5's real run file does the same. Mermaid's class names are global, and its `.label` collided with the parade's, so the parade's is now `.slot .label`. Style anything added to a chart under `.run-chart-visual`. On a phone, the widest chart is what limits label size: its labels are about 10 px at a 475 px viewBox, so a run with more columns or longer names needs a look, and `tests/e2e/write-up.spec.ts` fails below 10 px. Mermaid 12 is a dev dependency only, and no reader loads it.
- 2026-11-01: piece 3's treatment (#58) follows the research: a quiet page in Bricolage Grotesque 1.001, one 21 KB subset file. It tried the font on the title too, which harmed the transition, so the title stays in the house font (G44). The treatment's stylesheet is imported by the piece's MDX, so only that page loads it, and `data-piece` on the article scopes it. Later treatments can do the same, with no other change to the template.
- 2026-11-01: the Swirl (#62) is in piece 3, unchanged: `content/lorem/one-offs/swirl-math.ts` drew every letter identically to the prototype across 120 scroll positions at three phone sizes. Its section uses the prototype's own text, split into four paragraphs, so it's the same length Josh tested. The tall height is held in CSS (`--swirl-wind` in `ut-labore.css`), and a test fails if the text changes enough to make that value wrong. Until the first draw, each paragraph pins in its own grid row, so a slow or failed bundle shows all the text. G45 settles the desktop stage. The phone prototype is on the `spiral-prototype` branch, with no PR, for after V1. Checked against Astro 7.4.4, @astrojs/mdx 8.1.2, Playwright 1.64.1 and Safari on the iOS 27.2 Simulator.
- 2026-11-01: batch 2 of phase 3 (#54 to #56) put the robot, the battle and the carousel on piece 2, each beside its floor, and added G41–G43. Later moving charts can copy any of the three shapes: CSS only on a timeline, a pure function of a tick, or a spring writing transforms. The `spin-up` floor still tells the stages' story, not the robot's: Josh's plan for the robot is unchanged, so the floor beside it is about something else until phase 5 picks what ships. Checked on the iOS Simulator (iOS 27.2) with the toolbar already collapsed; the toolbar expanding mid-robot still needs Josh's phone.
- 2026-11-01: Josh's phone recordings found the old page showing through the card for a frame in WebKit, as the pages under it swapped just as it began to fade. They now swap 60 ms apart from the fade. Josh still saw an intermittent flash of characters at 30 ms, and the one-frame jump on Chrome's back arrow remains, from Chrome's own code. G46 adds fetching ahead for the tap's lag, and the workaround for #18377, which reached Josh's phone after being missed in one earlier test. Later transition work should check Back on Chrome on iOS.
- 2026-11-01: the *Too Loud a Solitude* cast replaces *Alice* on every piece with a cast (#60, #61). Haňťa keeps Josh's marker lines as filled shapes (about 18 KB), because redrawing him lost the scowl, and the other three are redrawn by hand from his drawings. The press gained a short block under its base, since it stops above the hip line. Each cast member has its own `gait` in the registry, for a hand-tuned walk on the shared legs.
- 2026-11-01: Josh's review of the moving charts: the battle stays for now, to revisit with `/creative-iteration` 1.0. The carousel now launches nine agent panels (G47), taller and spread out, and the robot's brain drop takes about 10svh of scrolling, with the switching on slower and steady. Josh says the building blocks are ready for content.
- 2026-11-02: phase 3 is done. Josh signed off on the live cast and charts ("It all looks so good"), expecting to tweak them as he writes the pieces that use them, and the checkpoint on `main` (d2bee09) passed. Phase 4 is next.
- 2026-11-02: auto-merge is the default (G48). `pnpm check:selected` runs the mechanical checks and the specs for what changed, **Checks** is cut to the noindex gate, and QR codes give way to a plain link Josh can copy into the browser he's testing (`pnpm phone`). Phase 6 should revisit this before the launch.
- 2026-11-02: Josh's drawing photo, a blank template sheet and the inking tools are now in `docs/cast/` (G37 changed), so a curious reader can see the cast is hand-drawn, and a "how I built this" write-up has its material. His phone's metadata is removed on conversion.
- 2026-11-02: phase 3's retro added `CODING_STANDARDS.md`, `agents/stack-traps.md` and the research behind them (G49), a Review section in the PR template, and union merges for this file, which conflicted on every parallel PR. Phase 3.5 now sits before phase 4, and evaluates all of this.
- 2026-11-02: phase 3.5 is done, in under an hour. The evidence for the standards is thin but not negative, so they stay and get re-scored on later PRs. Stack traps fixed what the repo has no example of. The test can't separate a skill from a pointer, so the pointer stays and no skill was added. A `pre-push` hook runs lint and format. Phase 4 is next, and its new theme code gets the same standards.
- 2026-11-02: reviews run on Opus with no limit on findings, and a finding stays open until disproved (G50). Phase 3.5's reviewer scores came from Sonnet, and the agent scoring them had also written the standards, so they don't measure what PR reviews catch. Josh declined a rerun on Opus as more process than this needs. Re-scoring on later PRs still stands.
- 2026-11-30: Mahjitos joins the site at `/skill/mahjitos/` (G51): built in CI from `jjwinskill/mahjitos` at a pinned commit and copied into the build, with a smoke check. Nothing links to it yet. ADR 0002 records why, and `docs/agents/mahjitos.md` is the how-to for updating it.
- 2026-11-30: Mahjitos pinned at `4d17894`: a first visit opens with Press start and the full intro again (the white flash at the slam stays gone).
- 2026-11-30: Mahjitos pinned at `f3bb39e`: no layout shift on load (the first render waits briefly for its fonts), a smoother title-screen parade (sprites snap to whole pixels), and the intro on every load with a dark start-up (no white flash on reload).
- 2026-11-30: Mahjitos pinned at `065f488`: link previews (a 1200x630 title-screen image, Open Graph and large-image tags), smooth text, a calmer title screen (four buttons, with Settings & More and a first-night offer of the lessons), Archie, Leo, the Troll and the Bigfoot open from the start, and a first game in the standard style (Classic tiles, walnut racks, 8 jokers and no blanks).
- 2026-12-30: The Long Count joins the site at `/skill/the-long-count/`: built in CI from `jjwinskill/the-long-count` at a pinned commit and copied into the build, the way Mahjitos is (G52, ADR 0002), with a smoke check. Nothing links to it. `docs/agents/the-long-count.md` is the how-to. **Checks** now fails when a game's build fails, where it was skipped before, and its axe run waits until a page has drawn its main landmark. Phase 6's soft launch has to copy both games in.
- 2027-01-01: The Long Count pinned at `2390d21`: Reno is finished (levels 6 to 8, with their lessons and scenes), the table is livelier, and a game saved in the first release carries on. Don't roll it back to the first release (`ce67178`), which can't read the games this version saves. The oldest merge that can is `5b71cbe`, where a game past level 6 waits.
