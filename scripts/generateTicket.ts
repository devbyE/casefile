/**
 * Generates a Bug Replay Studio ticket from a failed test.
 *
 * Author: E.W.
 */

import "dotenv/config";
import OpenAI from "openai";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import type { BugTicket } from "../src/types/bugTicket.js";

// Placeholder input that will later come from the real test runner.
const failedTest = {
  testName: "Dashboard total matches the sum of line items",
  errorMessage: "Expected: 125\nReceived: 150",
};

// The schema mirrors the shared BugTicket type used by the React application.
const bugTicketSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    status: { type: "string", enum: ["open", "investigating", "fixed", "verified"] },
    severity: { type: "string", enum: ["low", "medium", "high", "critical"] },
    category: { type: "string" },
    summary: { type: "string" },
    problem: { type: "string" },
    expectedBehavior: { type: "string" },
    actualBehavior: { type: "string" },
    stepsToReproduce: { type: "array", items: { type: "string" } },
    environment: { type: "string" },
    rootCause: { type: "string" },
    fixSummary: { type: "string" },
    resolutionNotes: { type: "string" },
    timeline: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          label: { type: "string" },
          detail: { type: "string" },
        },
        required: ["label", "detail"],
      },
    },
    tags: { type: "array", items: { type: "string" } },
  },
  required: [
    "id",
    "title",
    "status",
    "severity",
    "category",
    "summary",
    "problem",
    "expectedBehavior",
    "actualBehavior",
    "stepsToReproduce",
    "environment",
    "rootCause",
    "fixSummary",
    "resolutionNotes",
    "timeline",
    "tags",
  ],
} as const;

/**
 * Removes markdown fences in case the model returns fenced JSON despite the prompt.
 *
 * Author: E.W.
 */
function stripMarkdownCodeFence(responseText: string): string {
  return responseText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

/**
 * Asks the model to investigate the failure and return the Bug Replay Studio fields.
 *
 * Author: E.W.
 */
async function requestBugTicket(client: OpenAI): Promise<string> {
  const systemPrompt = [
    "Act as a careful bug investigator.",
    "Use the failed test details to create a useful bug ticket for a developer.",
    "Return ONLY valid JSON. Do not include markdown, code fences, or a preamble.",
    "The JSON must match these fields exactly: id, title, status, severity, category, summary, problem, expectedBehavior, actualBehavior, stepsToReproduce (array), environment, rootCause, fixSummary, resolutionNotes, timeline (array of objects with label and detail), tags (array).",
    "Use status values open, investigating, fixed, or verified, and severity values low, medium, high, or critical.",
    "When the test details do not prove a root cause or fix, say that it is not yet identified or pending instead of inventing certainty.",
  ].join(" ");

  const response = await client.responses.create({
    // Use a cost-efficient model because one structured ticket is a lightweight task that does not need a flagship model.
    model: "gpt-5-mini",
    input: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Failed test name: ${failedTest.testName}\nError message:\n${failedTest.errorMessage}`,
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "bug_ticket",
        strict: true,
        schema: bugTicketSchema,
      },
    },
  });

  return response.output_text;
}

/**
 * Parses the model output and checks its top-level BugTicket shape before writing it.
 *
 * Author: E.W.
 */
function parseBugTicket(responseText: string): BugTicket {
  const parsed: unknown = JSON.parse(stripMarkdownCodeFence(responseText));

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("The model response was not a JSON object.");
  }

  const ticket = parsed as Partial<BugTicket>;
  const hasRequiredArrays = Array.isArray(ticket.stepsToReproduce)
    && Array.isArray(ticket.timeline)
    && Array.isArray(ticket.tags);

  if (typeof ticket.id !== "string" || typeof ticket.title !== "string" || !hasRequiredArrays) {
    throw new Error("The JSON object did not match the expected BugTicket shape.");
  }

  return parsed as BugTicket;
}

/**
 * Saves the generated ticket in the JSON location that the app can load later.
 *
 * Author: E.W.
 */
async function saveBugTicket(ticket: BugTicket): Promise<string> {
  const outputPath = resolve(process.cwd(), "generated", "ticket.json");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(ticket, null, 2)}\n`, "utf8");
  return outputPath;
}

/**
 * Runs the generator while handling missing configuration, API failures, and bad JSON clearly.
 *
 * Author: E.W.
 */
async function main(): Promise<void> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === "your-key-here") {
    console.log("OPENAI_API_KEY is missing. Add your API key to a local .env file, then run npm run generate again.");
    return;
  }

  const client = new OpenAI({ apiKey });

  try {
    const responseText = await requestBugTicket(client);
    const ticket = parseBugTicket(responseText);
    const outputPath = await saveBugTicket(ticket);

    console.log(`Generated ticket saved to ${outputPath}`);
    console.log(JSON.stringify(ticket, null, 2));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Could not generate the bug ticket: ${message}`);
  }
}

void main();
