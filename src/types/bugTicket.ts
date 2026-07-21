/**
 * Shared types for Bug Replay Studio.
 * Defines the shape of a bug ticket and its replay timeline steps.
 *
 * Author: E.W.
 */

export type TicketStatus = "open" | "investigating" | "fixed" | "verified";

export type TicketSeverity = "low" | "medium" | "high" | "critical";

export interface TimelineStep {
  // Short label shown in the replay control, for example "Reproduced issue".
  label: string;
  // Longer description of what happened at this point in the investigation.
  detail: string;
}

export interface BugTicket {
  id: string;
  title: string;
  status: TicketStatus;
  severity: TicketSeverity;
  category: string;
  summary: string;
  problem: string;
  expectedBehavior: string;
  actualBehavior: string;
  stepsToReproduce: string[];
  environment: string;
  rootCause: string;
  fixSummary: string;
  resolutionNotes: string;
  timeline: TimelineStep[];
  tags: string[];
  // Marks tickets produced by the AI generation script so the UI can show a badge.
  // Optional keeps existing sample tickets unchanged.
  aiGenerated?: boolean;
}
