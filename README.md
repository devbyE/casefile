# Casefile

Turns a failing test into a structured, developer-ready bug ticket, complete with reproduction steps, severity, environment, and a likely root cause.

**Live demo:** https://casefile-project.vercel.app

![Casefile board and detail view](docs/casefile.png)

## What it is

Casefile is a bug-investigation tool that models the path from a raw test failure to a clean ticket a developer can act on. It ships with a set of sample cases plus tickets produced by an AI detection engine, and it includes a safe in-browser demo so a visitor can watch a ticket get generated without any API key or cost.

It is a deliberately scoped portfolio demonstrator of a tests-to-AI pipeline, not a production monitoring platform. The focus is a clear, well-structured front end and a working generation flow end to end.

## Features

- **List and Kanban board views** of every case, toggerable in one click
- **Case detail panel** with problem, expected vs actual, steps to reproduce, environment, and root cause
- **Replay timeline** that walks through how a case unfolded
- **AI generated cases** marked with a distinct badge in both views
- **Safe interactive demo:** a Generate button that plays a short analyzing beat, then reveals a pre-made AI ticket into the list and board and opens it, with a reset to run it again
- **Light and dark themes** and a stats strip summarizing open, investigating, fixed, and verified counts
- **Vitest test suite** covering the core rendering and state logic

## How the AI pipeline works

A terminal script reads a failed test, sends it to the OpenAI API, and gets back a structured bug ticket saved as JSON that the app then displays alongside the hand-written samples.

The important part for a public site: this generation step runs locally from the command line and reads its key from a local `.env` file that is never committed. The deployed site and its interactive demo make no API calls and require no key, so there is no exposed secret and no per-visit cost.

## Tech stack

React, TypeScript, Vite, Vitest, and the OpenAI API for the offline generation script.

## Running locally

Install dependencies:

```
npm install
```

Start the dev server:

```
npm run dev
```

Run the tests:

```
npm test
```

Build for production:

```
npm run build
```

The offline AI generation script lives in `scripts/` and expects an OpenAI API key in a local `.env` file. It is optional and separate from running or deploying the app.

## Status

Live and deployed. Built in named feature branches merged to `master`.
