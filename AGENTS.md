# Agent notes for votemap.net

Guidance for coding agents working on this repo.

Product rules live in [spec/README.md](spec/README.md).

## Pull / merge requests — always use the template

**Every PR/MR body must follow `.github/PULL_REQUEST_TEMPLATE.md`.** Do not invent a free-form description.

When creating or updating a PR:

1. Copy the template sections exactly: **Description**, **Type of change**, **Checklist**, and **How to test**.
2. Fill in a clear summary, link related issues (`Closes #…` when applicable), and check the relevant boxes.
3. Complete **How to test** with concrete steps; for UI changes, also embed the required screenshots there (see below).
4. Keep the checklist honest — run `npm run lint` and `npm run build` before claiming they pass.

## UI / landing page changes — screenshots are mandatory

**Do not consider a UI change done until fresh screenshots are captured and shown.**

After **every** visual change (including follow-ups like “remove X”, spacing tweaks, theme fixes):

1. **Re-capture screenshots immediately** — old artifacts are not enough. Overwrite files under `/opt/cursor/artifacts/screenshots/`.
2. Capture at least:
   - Desktop light mode
   - Desktop dark mode
   - Mobile (~390px) light mode
   - Mobile (~390px) dark mode
3. Prefer **clean full-page PNGs** of the site itself (no browser chrome / DevTools). Hide Next.js dev overlays when capturing.
4. Prefer frames that show the changed UI clearly (not only the hero).
5. **Show the screenshots in your reply to the user** (so they can review on phone) **and** embed them in the PR description.
6. Commit/push code first if needed, but **never skip screenshot refresh** on the same turn as a UI edit.
7. Respect existing **dark/light** (`next-themes`) and **effects** (footer magic-wand) toggles when adding animated or themed UI.

## Stack reminders

- Next.js App Router with `output: 'export'` (static export) — no server-only APIs at request time.
- Landing UI lives in `app/page.tsx` + `components/landing/*` (Chakra UI + framer-motion).
- Prefer free, keyless embeds (e.g. `react-tweet`) over paid APIs when embedding third-party content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
