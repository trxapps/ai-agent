# Event-Driven Instagram Content Agent

A single-document Markdown instruction source for ChatGPT to create event-driven Instagram Feed content for Apple The Exchange TRX.

## ChatGPT external instruction URL

Use this one raw Markdown URL as the external instruction source:

https://raw.githubusercontent.com/trxapps/ai-agent/feature/event-driven-instagram-agent/AGENTS.md

The document is self-contained and defines the six-agent workflow, event research and scoring rules, visual decisions, ten image-prompt elements, output structure, and validation rules.

**Integration note:** a raw Markdown URL is a content source, not an Apps SDK connection protocol. The ChatGPT App or external-instruction feature being used must support fetching and consuming a remote Markdown URL. No MCP server, API server, webhook, database, or external model API is part of this design.

## Agent workflow

1. Event Intelligence Agent — discovers and verifies global and Malaysia-relevant event candidates.
2. Event Evaluation Agent — scores candidates and selects an event or evergreen fallback.
3. Visual Direction Agent — determines the campaign objective.
4. Creative Direction Agent — determines the creative concept.
5. Visual Style Agent — determines the visual aesthetic.
6. Image Prompt Agent — produces ten prompt elements and the final generation prompt.

## Runtime

ChatGPT is the reasoning and execution host using GPT Native capabilities. No external API key or external model identifier is required. Research depends on tools available in the current ChatGPT session; unavailable research must be reported honestly.

## Event selection

Candidate scores use five weighted criteria: Apple brand relevance (30), Malaysia audience relevance (25), Instagram content potential (20), timing relevance (15), and retail/lifestyle relevance (10). Only verified candidates with source URLs and a score of at least 60/100 are eligible. When no suitable event exists, the workflow falls back to evergreen content.

## Contracts and configuration

The detailed JSON schemas, agent definitions, scoring rules, and prompt template remain in the repository as maintainable source artifacts. The single raw Markdown instruction document contains the operational instructions needed by ChatGPT and does not require fetching those files individually.

## Validation

Run:

```sh
npm test
```

Tests use Node.js built-in test runner and do not require external dependencies.
