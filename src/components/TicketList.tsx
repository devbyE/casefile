/**
 * Left panel list of bug tickets.
 * Highlights the active ticket and reports clicks back to the parent.
 *
 * Author: E.W.
 */

import type { BugTicket } from "../types/bugTicket";
import { StatusBadge } from "./StatusBadge";
import { SeverityBadge } from "./SeverityBadge";
import { AiGeneratedBadge } from "./AiGeneratedBadge";

interface TicketListProps {
  tickets: BugTicket[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function TicketList({ tickets, selectedId, onSelect }: TicketListProps) {
  return (
    <nav className="ticket-list" aria-label="Bug tickets">
      {tickets.map((ticket) => {
        // Apply the active style only to the currently selected ticket.
        const isActive = ticket.id === selectedId;

        return (
          <button
            key={ticket.id}
            type="button"
            className={`ticket-card ${isActive ? "ticket-card-active" : ""}`}
            onClick={() => onSelect(ticket.id)}
            aria-current={isActive}
          >
            <span className="ticket-card-id">{ticket.id}</span>
            <span className="ticket-card-title">{ticket.title}</span>
            <span className="ticket-card-badges">
              <StatusBadge status={ticket.status} />
              <SeverityBadge severity={ticket.severity} />
              {ticket.aiGenerated && <AiGeneratedBadge />}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
