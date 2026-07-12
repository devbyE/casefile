# Casefile

Turn a caught bug into a clear, replayable investigation.

Casefile takes a bug and presents it as a case: the problem, what was expected, what actually happened, how to reproduce it, the root cause, the fix, and a step-by-step replay of how the investigation unfolded.

**[Live demo](#)** · **[Repository](#)**

---

## Why this exists

Most bug reports are messy. A screenshot, a vague description, and a developer left guessing. Tools that solve this at scale (repro.dev, TraceKit, Faultline) monitor live production traffic across teams and thousands of users.

Casefile is a focused demonstrator of a narrower idea: take a failure caught by a test suite, turn it into a structured investigation, and make the whole story legible in about thirty seconds. It is deliberately scoped. The goal is not to compete with production monitoring platforms. The goal is to show the pipeline working end to end, and to make clear design decisions along the way that I can defend.

## What it does today

- **Case list and detail view.** Four sample investigations, each with problem, expected vs actual behavior, reproduction steps, environment, root cause, fix summary, and resolution notes.
- **Replay timeline.** Step through an investigation one stage at a time, from the initial report to the verified fix. This is the signature feature and the reason the app exists.
- **Board view.** The same cases grouped into status columns (Open, Investigating, Fixed, Verified). Click any card to open its full investigation.
- **Light and dark themes.** Light by default, toggled from the header.
- **Test suite.** Six tests covering the app's core behaviors: rendering, case selection, the stats strip, replay navigation, and a boundary check on the replay controls.

## What is in progress

The detection engine is the next phase and is not yet built. The intended pipeline:

1. The test suite runs and catches a failure. *(done: the runner and tests exist)*
2. The failure is sent to an AI, which writes a structured bug ticket from it. *(in progress)*
3. The generated tickets become the cases displayed in the app. *(in progress)*

The sample cases currently in the app are hand-written examples, not AI-generated. This README will be updated when that changes.

## Design decisions

A few choices worth explaining, since the reasoning matters more than the code:

**The tests stay manual, and that is the point.** A test is a statement of what correct behavior looks like. The runner catches failures and the AI describes them, but neither knows what "correct" means until a human defines it. An AI deciding on its own what counts as a bug would be unreliable and would invent things. Grounding the output in real, provable test failures is what makes it trustworthy.

**Sample data is fabricated.** Every case in the app is realistic but invented. No real code, real bugs, or real work data appears anywhere in this project.

**No live AI calls from the public site.** Exposing an API key to the open internet means paying for every stranger's click and carrying a security risk, with no return on a portfolio project. The live demo presents the results of the pipeline rather than running it per visitor. This is a deliberate tradeoff, not a limitation I failed to solve.

**Board view uses clickable cards, not drag and drop.** Dragging a card between status columns implies changing a bug's status. With read-only data, that would either do nothing or let a visitor scramble the board, and neither is honest. Drag and drop becomes meaningful once cases are editable, so it is deferred until then.

## Tech stack

React, TypeScript, Vite, plain CSS with custom properties for theming, Vitest and React Testing Library for tests.

No UI framework, no component library, no state management library. The app is small enough that adding them would be decoration rather than engineering.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Tests

```bash
npm run test        # watch mode, reruns on change
npm run test:run    # run once and exit
```

## Build

```bash
npm run build
```

## Roadmap

- [x] Read-only interactive app with replay timeline
- [x] Light and dark themes
- [x] Board view
- [x] Test suite
- [ ] AI detection engine: failed test to generated bug ticket
- [ ] Interactive demo on the live site
- [ ] Deploy

---

Built by evasive.
