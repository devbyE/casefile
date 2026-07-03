/**
 * Root component for Bug Replay Studio.
 * Owns the selected ticket state and lays out the two-panel view.
 *
 * Author: E.W.
 */

import { useState } from "react";
import type { TicketStatus } from "./types/bugTicket";
import { bugTickets } from "./data/bugTickets";
import { AppHeader } from "./components/AppHeader";
import { TicketList } from "./components/TicketList";
import { TicketDetails } from "./components/TicketDetails";
import "./App.css";

export default function App() {
  // Default to the first ticket so the detail panel is never empty on load.
  const [selectedId, setSelectedId] = useState(bugTickets[0].id);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Find the full ticket object that matches the selected id.
  const selectedTicket = bugTickets.find((ticket) => ticket.id === selectedId);
  const statusOrder: TicketStatus[] = [
    "open",
    "investigating",
    "fixed",
    "verified",
  ];
  const statusCounts = statusOrder.map((status) => ({
    status,
    count: bugTickets.filter((ticket) => ticket.status === status).length,
  }));

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }

  return (
    <div className="app" data-theme={theme}>
      <AppHeader theme={theme} onToggleTheme={toggleTheme} />
      <section className="stats-strip" aria-label="Case statistics">
        <span className="stats-total">{bugTickets.length} cases</span>
        {statusCounts.map(({ status, count }) => (
          <span key={status} className="stats-item">
            <span className={`stats-dot stats-dot-${status}`} />
            <span className="stats-label">{status}</span>
            <span className="stats-count">{count}</span>
          </span>
        ))}
      </section>
      <main className="app-main">
        <TicketList
          tickets={bugTickets}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <TicketDetails ticket={selectedTicket} />
      </main>
      <footer className="app-footer">
        Built with React, TypeScript, and Vite.
      </footer>
    </div>
  );
}
