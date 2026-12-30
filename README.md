# Event-Driven Instagram Content Agent

A contract-first agent specification for discovering relevant global and Malaysian events and translating selected opportunities into Instagram Feed visual direction and image-generation prompts for Apple The Exchange TRX.

## Architecture

1. Event Intelligence Agent — discovers and verifies event candidates.
2. Event Evaluation Agent — scores candidates and selects an event or evergreen fallback.
3. Visual Direction Agent — determines the campaign objective.
4. Creative Direction Agent — determines the creative concept.
5. Visual Style Agent — determines the visual aesthetic.
6. Image Prompt Agent — produces ten prompt elements and the final generation prompt.

## Runtime

The runtime contract targets GPT Native host execution. It does not require an external API key or external model identifier. Research capabilities depend on tools available in the host session; the agent must report unavailable research rather than claim live verification.

## Event selection

Candidate scores use five weighted criteria: Apple brand relevance (30), Malaysia audience relevance (25), Instagram content potential (20), timing relevance (15), and retail/lifestyle relevance (10). Only verified candidates with source URLs are eligible. The minimum selection score is 60/100. When no suitable event exists, the workflow falls back to evergreen content.

## Contracts

- `contracts/event.schema.json`
- `contracts/decision.schema.json`
- `contracts/image-prompt.schema.json`
- `contracts/output.schema.json`

The canonical ten prompt elements are defined in `template-prompt.json`.

## Validation

Run:

```sh
npm test
```

Tests use Node.js built-in test runner and do not require external dependencies.
