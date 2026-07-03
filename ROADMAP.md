# Casefile

Turn a caught bug into a clear, replayable investigation. A focused developer tool that takes a failing test, uses AI to write a structured bug ticket, and presents it as a case with a problem, root cause, timeline, and resolution.

Author: E.W.

---

## What Casefile is

Casefile is a portfolio demonstrator, not a production monitoring product. It shows a complete tests-to-AI pipeline in a small, deliberate scope: a test fails, that failure is turned into a written investigation by an AI, and the result is presented as a case with a problem, root cause, timeline, and resolution.

Production tools like repro.dev, TraceKit, and Faultline solve bug monitoring at scale for live applications with real traffic. Casefile is a focused version built to demonstrate the core pipeline and the thinking behind it. The goal is not novelty of idea. The goal is execution quality and the ability to explain the design choices behind it.

## Who it is for

The primary audience is recruiters and hiring engineers reviewing a portfolio. It is meant to be launched from the portfolio site, explored in a few minutes, and understood quickly. The concept and code are personal and separate from any work systems or data.

---

## Scope decisions already made

These are the deliberate calls that keep the project focused. They are choices, not shortcuts.

- Read-only interactive version was built first. A polished read-only app is more valuable than a half-working feature-heavy one.
- Sample data is fake. All tickets shown are realistic but invented. Nothing from real work code, real bugs, or any protected data is ever used.
- The safe demo approach is preferred over a live public AI call. The engine runs during development. The site presents the results of that engine as a demo, so no AI key is exposed to the public and there is no per-visitor cost.
- Casefile deploys as its own website with its own URL, linked from the portfolio in a new tab, the same pattern as the 404 arcade game.

---

## Current status

- Read-only interactive v1 is built and runs. Two-panel layout, four sample tickets, click to select with active highlight, full detail view, and a replay timeline with previous and next controls.
- An author signature system is embedded across the codebase: a signature module, a console mark, and a build-time author stamp baked into the compiled output.
- The app builds clean and runs locally. Work lives on a feature branch, local only, with no remote push.
- SSH commit signing was attempted and set aside. It is optional and does not affect the app.

---

## Roadmap

### Phase 1: Foundation (done)
- Read-only two-panel app with sample tickets, detail view, and replay timeline
- Author signature marks embedded
- Clean local build

### Phase 2: Visual pass (next)
- Give the app a considered, intentional look rather than a default template feel
- Make the bug's story legible at a glance: status and severity instantly scannable, the replay timeline feeling like a real playback
- Polish empty states, active states, and the mobile layout
- Do this before adding new features so later features inherit the finished look

### Phase 3: The detection engine
- Add a test runner (Vitest) and write real tests for the app
- A failing test produces a structured bug ticket written by an AI through an API
- The generated tickets become the app's displayed cases
- This is the step where Casefile stops being a static demo and becomes a real pipeline

### Phase 4: Safe interactive demo
- Present the engine's results on the live site in a way that feels interactive
- A visitor can trigger a demo run that plays out using pre-generated results, so it looks live with no exposed key and no per-click cost

### Phase 5: Ship it
- Write the README (framed as described in "What Casefile is")
- Deploy to its own URL on Vercel
- Add the Casefile card to the portfolio with a live demo link and a repo link
- Optional later: a custom domain

### Optional, added before final rollout
- Automatic triggers so the test runner can run on its own, on a schedule or by command
- A git hook so the check runs on each commit

### Save for later
- A truly live public AI version where visitors trigger real AI calls
- Create and edit ticket form
- localStorage persistence
- Any backend, auth, or team features

---

## Conventions in force

- No em dashes anywhere in project text
- Function header comments plus inline comments, author tag E.W. with no dates
- Local-only Git, feature branches, frequent local commits, no push without explicit approval
- Before deleting or moving any file: state the file, its location, why it is safe, and what was preserved first

---

## Housekeeping notes

- A few throwaway test commits from the signing experiment (AUTHORS file, test signed commit) should be squashed out before any merge to keep history clean.
- The project was renamed from Bug Replay Studio to Casefile.
