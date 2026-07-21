/**
 * Kanban board view of bug tickets grouped by status.
 * Lets a compact case card select the ticket and return to the list.
 *
 * Author: E.W.
 */

import type { BugTicket, TicketStatus } from "../types/bugTicket";
import { SeverityBadge } from "./SeverityBadge";
import { AiGeneratedBadge } from "./AiGeneratedBadge";

interface BoardViewProps {
  tickets: BugTicket[];
  onSelectCase: (id: string) => void;
}

export function BoardView({ tickets, onSelectCase }: BoardViewProps) {
  // Keep the board columns in the same workflow order used by the stats row.
  const columns: Array<{ status: TicketStatus; label: string }> = [
    { status: "open", label: "Open" },
    { status: "investigating", label: "Investigating" },
    { status: "fixed", label: "Fixed" },
    { status: "verified", label: "Verified" },
  ];

  return (
    <section className="board-view" aria-label="Bug tickets by status">
      {columns.map(({ status, label }) => {
        // Filter the ticket data without changing its source order.
        const columnTickets = tickets.filter((ticket) => ticket.status === status);

        return (
          <section key={status} className="board-column">
            <header className="board-column-header">
              <span className={`board-status-dot board-status-dot-${status}`} />
              <span className="board-column-title">{label}</span>
              <span className="board-column-count">{columnTickets.length}</span>
            </header>

            <div className="board-column-cards">
              {columnTickets.map((ticket) => (
                <button
                  key={ticket.id}
                  type="button"
                  className="board-card"
                  onClick={() => onSelectCase(ticket.id)}
                >
                  <span className="board-card-id">{ticket.id}</span>
                  <span className="board-card-title">{ticket.title}</span>
                  <span className="board-card-badges">
                    <SeverityBadge severity={ticket.severity} />
                    {ticket.aiGenerated && <AiGeneratedBadge />}
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
