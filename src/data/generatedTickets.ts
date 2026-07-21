/**
 * Loads tickets produced by the standalone AI generation script.
 *
 * Author: E.W.
 */

import generatedTicketJson from "../../generated/ticket.json";
import type { BugTicket } from "../types/bugTicket";

// The generator may save one ticket now or an array of tickets later.
const generatedTicketData = generatedTicketJson as unknown as BugTicket | BugTicket[];

// Normalize either JSON shape and mark every generated result for the UI.
export const generatedTickets: BugTicket[] = (
  Array.isArray(generatedTicketData) ? generatedTicketData : [generatedTicketData]
).map((ticket) => ({
  ...ticket,
  aiGenerated: true,
}));
