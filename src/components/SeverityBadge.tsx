/**
 * Renders a colored badge for a ticket severity.
 *
 * Author: E.W.
 */

import type { TicketSeverity } from "../types/bugTicket";

interface SeverityBadgeProps {
  severity: TicketSeverity;
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  // Map each severity value to a readable label for display.
  const labels: Record<TicketSeverity, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
  };

  return (
    <span className={`badge badge-severity badge-severity-${severity}`}>
      {labels[severity]}
    </span>
  );
}
