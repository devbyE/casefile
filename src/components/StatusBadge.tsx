/**
 * Renders a colored badge for a ticket status.
 *
 * Author: E.W.
 */

import type { TicketStatus } from "../types/bugTicket";

interface StatusBadgeProps {
  status: TicketStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  // Map each status value to a readable label for display.
  const labels: Record<TicketStatus, string> = {
    open: "Open",
    investigating: "Investigating",
    fixed: "Fixed",
    verified: "Verified",
  };

  return (
    <span className={`badge badge-status badge-status-${status}`}>
      {labels[status]}
    </span>
  );
}
