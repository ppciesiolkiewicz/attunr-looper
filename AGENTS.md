<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

A browser audio looper, taken out of the attunr app. Read `README.md` first. The rules for each part are in the `CLAUDE.md` beside its code; `src/lib/looper/CLAUDE.md` and `src/components/looper/CLAUDE.md` are the main ones, and `spec/` holds the behaviour specs. Some of those notes still name parts of the full app (course, plans, chord pages) that are not in this repo.

Before calling a change done: `npm test`, `npm run typecheck`, `npx eslint <changed files>`, and look at the page with `npm run dev`.
