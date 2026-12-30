import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const json = async (path) => JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));

test("ChatGPT external instructions are self-contained and define the six-agent workflow", async () => {
  const instructions = await readFile(new URL("../AGENTS.md", import.meta.url), "utf8");
  for (const required of [
    "Event Intelligence Agent",
    "Event Evaluation Agent",
    "Visual Direction Agent",
    "Creative Direction Agent",
    "Visual Style Agent",
    "Image Prompt Agent",
    "https://raw.githubusercontent.com/trxapps/ai-agent/feature/event-driven-instagram-agent/AGENTS.md",
    "Asia/Kuala_Lumpur",
    "evergreen_fallback",
    "Final Generation Prompt"
  ]) {
    assert.ok(instructions.includes(required), `AGENTS.md must include: ${required}`);
  }
  assert.doesNotMatch(instructions, /MCP server|API server|external model API is required/i);
});

test("template contains the ten canonical prompt elements", async () => {
  const template = await json("template-prompt.json");
  assert.deepEqual(Object.keys(template), [
    "Subject",
    "Background",
    "Background Elements",
    "Typography",
    "Composition",
    "Lighting & Rendering",
    "Color Direction",
    "Image Output",
    "Negative Prompt",
    "Final Generation Prompt"
  ]);
});

test("event evaluation weights total 100 and have all five criteria", async () => {
  const rules = await json("agents/event-evaluation/scoring-rules.json");
  const weights = rules.criteria.map((item) => item.weight);
  assert.equal(weights.reduce((sum, weight) => sum + weight, 0), 100);
  assert.deepEqual(rules.criteria.map((item) => item.id), [
    "apple_brand_relevance",
    "malaysia_audience_relevance",
    "instagram_content_potential",
    "timing_relevance",
    "retail_lifestyle_relevance"
  ]);
});

test("orchestrator defines the six agents in the approved sequence", async () => {
  const workflow = await json("runtime/workflow.json");
  assert.deepEqual(workflow.steps.map((step) => step.agent), [
    "event-intelligence-agent",
    "event-evaluation-agent",
    "visual-direction-agent",
    "creative-direction-agent",
    "visual-style-agent",
    "image-prompt-agent"
  ]);
});

test("prompt dependency map covers exactly ten prompt elements", async () => {
  const builder = await json("agents/image-prompt/prompt-builder.json");
  assert.equal(Object.keys(builder.dependencies).length, 10);
  assert.ok(builder.dependencies["Final Generation Prompt"]);
});

test("runtime contract uses host-provided GPT Native execution without external credentials", async () => {
  const runtime = await json("runtime/runtime-contract.json");
  assert.equal(runtime.execution.provider, "gpt_native_host");
  assert.equal(runtime.execution.external_api_key_required, false);
  assert.equal(runtime.execution.external_model_identifier_required, false);
});

test("event schema requires verifiable source and date fields", async () => {
  const schema = await json("contracts/event.schema.json");
  assert.ok(schema.required.includes("name"));
  assert.ok(schema.required.includes("start_date"));
  assert.ok(schema.required.includes("source_url"));
  assert.ok(schema.required.includes("verified"));
});
