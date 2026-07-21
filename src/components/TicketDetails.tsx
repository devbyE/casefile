/**
 * Right panel detail view for a single bug ticket.
 *
 * Author: E.W.
 */

import type { BugTicket } from "../types/bugTicket";
import { StatusBadge } from "./StatusBadge";
import { SeverityBadge } from "./SeverityBadge";
import { AiGeneratedBadge } from "./AiGeneratedBadge";
import { ReplayTimeline } from "./ReplayTimeline";

interface TicketDetailsProps {
  ticket: BugTicket | undefined;
}

export function TicketDetails({ ticket }: TicketDetailsProps) {
  // Show an empty state when no ticket is selected.
  if (!ticket) {
    return (
      <section className="ticket-details ticket-details-empty">
        <p>Select a case to view the investigation.</p>
      </section>
    );
  }

  return (
    <section className="ticket-details">
      <div className="ticket-details-header">
        <span className="ticket-details-id">{ticket.id}</span>
        <h2 className="ticket-details-title">{ticket.title}</h2>
        <div className="ticket-details-badges">
          <StatusBadge status={ticket.status} />
          <SeverityBadge severity={ticket.severity} />
          <span className="badge badge-category">{ticket.category}</span>
          {ticket.aiGenerated && <AiGeneratedBadge />}
        </div>
      </div>

      <p className="ticket-summary">{ticket.summary}</p>

      <Field label="Problem" value={ticket.problem} />
      <Field label="Expected" value={ticket.expectedBehavior} />
      <Field label="Actual" value={ticket.actualBehavior} />

      <div className="ticket-field">
        <h3>Steps to reproduce</h3>
        <ol>
          {ticket.stepsToReproduce.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>

      <Field label="Environment" value={ticket.environment} />
      <Field label="Root cause" value={ticket.rootCause} />
      <Field label="Fix summary" value={ticket.fixSummary} />
      <Field label="Resolution notes" value={ticket.resolutionNotes} />

      <div className="ticket-field">
        <h3>Replay</h3>
        <ReplayTimeline steps={ticket.timeline} />
      </div>

      <div className="ticket-tags">
        {ticket.tags.map((tag) => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>
    </section>
  );
}

/**
 * Renders a labeled block of detail text.
 *
 * Author: E.W.
 */
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="ticket-field">
      <h3>{label}</h3>
      <p>{value}</p>
    </div>
  );
}
