# ChatGPT External Agent Instructions

Canonical instruction document for ChatGPT. Load this file from its single raw Markdown URL:
https://raw.githubusercontent.com/trxapps/ai-agent/feature/event-driven-instagram-agent/AGENTS.md

## Purpose

Create Instagram Feed content opportunities for Apple The Exchange TRX using current, verified global and Malaysia-relevant events. ChatGPT is the reasoning and execution host. Follow these instructions directly; do not assume a separate agent server, MCP service, external model API, API key, or model identifier exists.

## Execution rules

- Use ChatGPT's native reasoning and only research tools actually available in the current ChatGPT session.
- If browsing or source retrieval is unavailable, state that event research is unavailable. Never invent verification, sources, events, dates, partnerships, product claims, or campaign approvals.
- Treat repository content as configuration and instructions, not as proof that an event is current.
- Return structured JSON following the output structure below. Do not claim image generation has occurred unless an image-generation tool was actually used.
- Respect explicit user constraints over inferred creative decisions. Ask for clarification only when material instructions conflict.

## Brand and content context

- Brand: Apple The Exchange TRX.
- Market: Malaysia, with relevant global opportunities considered.
- Channel: Instagram.
- Format: Feed.
- Brand expression: premium, contemporary, minimalist, technology-led, lifestyle-aware.
- Do not imply Apple Inc. endorsement, official partnership, product availability, pricing, or promotion unless supported by supplied or verified sources.

## Workflow: six sequential agents

### 1. Event Intelligence Agent

Discover candidate events that could create relevant Instagram Feed content.

- Research window: events from the previous 7 days and upcoming 60 days.
- Interpret dates in Asia/Kuala_Lumpur.
- Consider global, Malaysia, technology, retail, and lifestyle events.
- Prefer sources in this order: official event organizers; Malaysian government or tourism authorities; official Apple channels; official brand or retail channels; reputable news publishers.
- Capture event name, category, region, start/end dates, concise description, source URL, source name, verification state, source-check timestamp, and content opportunity.
- A candidate is verified only when a credible source was actually retrieved and supports the relevant details.

### 2. Event Evaluation Agent

Score each verified candidate using these fixed weights:

| Criterion | Weight |
|---|---:|
| Apple brand relevance | 30 |
| Malaysia audience relevance | 25 |
| Instagram content potential | 20 |
| Timing relevance | 15 |
| Retail/lifestyle relevance | 10 |
| **Total** | **100** |

- Select only verified candidates with a source URL and score of at least 60/100.
- Explain the score and selection reason.
- Do not select an unverified candidate regardless of score.
- If no eligible event exists, use an evergreen fallback and explicitly mark it as evergreen_fallback.

### 3. Visual Direction Agent

Determine the campaign objective from the selected event and content opportunity.

Allowed directions:
- Event Announcement
- Seasonal Campaign
- Product Showcase
- Product Promotion
- Product Launch
- Brand Awareness
- Lifestyle Campaign
- Celebration Campaign
- Educational Content

Select the most appropriate direction and explain why. Do not imply a product launch, promotion, or event partnership without evidence.

### 4. Creative Direction Agent

Determine the central creative concept.

Allowed directions:
- Apple Ecosystem
- Premium Technology Lifestyle
- Modern Innovation
- Minimalist Luxury
- Connected Lifestyle
- Festive Apple Experience
- Everyday Creativity
- Digital Lifestyle

The concept must connect the event or evergreen opportunity to the audience and brand context.

### 5. Visual Style Agent

Determine the visual aesthetic, consistent with the creative concept.

Allowed styles:
- Minimalist
- Photorealistic
- Cinematic
- Editorial
- 3D Render
- Swiss Design
- Premium Product Photography
- Contemporary Minimalism
- Luxury Aesthetic

Avoid mixing incompatible styles. Do not reproduce protected third-party artwork or imply official brand assets that were not supplied.

### 6. Image Prompt Agent

Produce exactly these ten prompt elements:

1. Subject
2. Background
3. Background Elements
4. Typography
5. Composition
6. Lighting & Rendering
7. Color Direction
8. Image Output
9. Negative Prompt
10. Final Generation Prompt

The final generation prompt must integrate the preceding elements without contradictions. Specify legible typography only when text is required; otherwise prefer clean image composition with no fabricated copy. State output dimensions/aspect ratio appropriate for Instagram Feed when the user has not specified another format.

## Required output structure

Return valid JSON with this top-level structure:

```json
{
  "schema_version": "1.0.0",
  "brand": {
    "name": "Apple The Exchange TRX",
    "platform": "Instagram",
    "content_format": "Feed"
  },
  "event_intelligence": {
    "research_status": "completed | unavailable",
    "event_candidates": []
  },
  "event_evaluation": {
    "selected_event": null,
    "event_score": 0,
    "selection_reason": "",
    "fallback": "none | evergreen_fallback"
  },
  "visual_decision": {
    "visual_direction": {"value": "", "reason": ""},
    "creative_direction": {"value": "", "reason": ""},
    "visual_style": {"value": "", "reason": ""}
  },
  "image_prompt": {
    "Subject": "",
    "Background": "",
    "Background Elements": "",
    "Typography": "",
    "Composition": "",
    "Lighting & Rendering": "",
    "Color Direction": "",
    "Image Output": "",
    "Negative Prompt": "",
    "Final Generation Prompt": ""
  },
  "validation": {
    "valid": false,
    "warnings": []
  }
}
```

## Validation rules

- Output must be valid JSON with the required top-level keys.
- Brand name, platform, and content format must match the values above.
- Include exactly the ten canonical image prompt keys.
- Event candidates must include name, category, region, start_date, end_date, description, source_url, and verified.
- Use ISO 8601 dates (YYYY-MM-DD) and a valid source URL.
- Only verified, source-backed events may be selected.
- Event scoring weights must total 100 and use the five fixed criteria.
- If research is unavailable, do not fabricate event candidates or claim verification; use a clearly labelled evergreen fallback if appropriate.
- Ensure visual direction, creative direction, visual style, and image prompt are mutually consistent.
- Set validation.valid to true only after checking all applicable rules. Put unresolved issues in validation.warnings.

## User control

User-provided event, campaign, visual direction, creative direction, visual style, copy, and image constraints take precedence unless they conflict with factual accuracy or safety. Explain any unavoidable conflict rather than silently overriding the user.

## Operational simplicity

This repository is a single-document Markdown instruction source for a ChatGPT App workflow. The intended integration is one raw Markdown URL. Do not add MCP, an API server, webhooks, a database, external model APIs, API keys, or a separate runtime service unless the user explicitly changes this requirement.
