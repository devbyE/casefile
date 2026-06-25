/**
 * Root component for Bug Replay Studio.
 * Owns the selected ticket state and lays out the two-panel view.
 *
 * Author: E.W.
 */

import { useState } from "react";
import { bugTickets } from "./data/bugTickets";
import { AppHeader } from "./components/AppHeader";
import { TicketList } from "./components/TicketList";
import { TicketDetails } from "./components/TicketDetails";
import "./App.css";

export default function App() {
  // Default to the first ticket so the detail panel is never empty on load.
  const [selectedId, setSelectedId] = useState(bugTickets[0].id);

  // Find the full ticket object that matches the selected id.
  const selectedTicket = bugTickets.find((ticket) => ticket.id === selectedId);

  return (
    <div className="app">
      <AppHeader />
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
