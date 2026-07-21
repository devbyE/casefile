/**
 * Root component for Bug Replay Studio.
 * Owns the selected ticket state and lays out the two-panel view.
 *
 * Author: E.W.
 */

import { useState } from "react";
import type { TicketStatus } from "./types/bugTicket";
import { bugTickets } from "./data/bugTickets";
import { generatedTickets } from "./data/generatedTickets";
import { AppHeader } from "./components/AppHeader";
import { TicketList } from "./components/TicketList";
import { TicketDetails } from "./components/TicketDetails";
import { BoardView } from "./components/BoardView";
import "./App.css";

type CaseView = "list" | "board";
type GenerationStage = "idle" | "analyzing" | "drafting";

export default function App() {
  // Keep handwritten samples first, followed by any tickets from the AI generator.
  const allTickets = [...bugTickets, ...generatedTickets];

  // Default to the first ticket so the detail panel is never empty on load.
  const [selectedId, setSelectedId] = useState(allTickets[0].id);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [caseView, setCaseView] = useState<CaseView>("list");
  const [demoGenerated, setDemoGenerated] = useState(false);
  const [generationStage, setGenerationStage] = useState<GenerationStage>("idle");

  // Hide generated tickets until the local demo finishes its staged reveal.
  const visibleTickets = demoGenerated
    ? allTickets
    : allTickets.filter((ticket) => !ticket.aiGenerated);

  // Find the full ticket object that matches the selected id.
  const selectedTicket = visibleTickets.find((ticket) => ticket.id === selectedId);
  const statusOrder: TicketStatus[] = [
    "open",
    "investigating",
    "fixed",
    "verified",
  ];
  const statusCounts = statusOrder.map((status) => ({
    status,
    count: visibleTickets.filter((ticket) => ticket.status === status).length,
  }));

  /**
   * Runs the no-network ticket generation demo and its reset action.
   *
   * Author: E.W.
   */
  function handleGenerateTicket() {
    if (demoGenerated) {
      // Reset to an empty detail panel so the generated ticket is hidden again.
      setDemoGenerated(false);
      setSelectedId("");
      return;
    }

    // Use two local timers to make the staged demo feel like a short generation flow.
    setGenerationStage("analyzing");
    setTimeout(() => {
      setGenerationStage("drafting");
    }, 1000);
    setTimeout(() => {
      setDemoGenerated(true);
      setGenerationStage("idle");
      setSelectedId(generatedTickets[0].id);
      setCaseView("list");
    }, 2000);
  }

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }

  function selectFromBoard(id: string) {
    setSelectedId(id);
    setCaseView("list");
  }

  return (
    <div className="app" data-theme={theme}>
      <AppHeader theme={theme} onToggleTheme={toggleTheme} />
      <section className="stats-strip" aria-label="Case statistics">
        <span className="stats-total">{visibleTickets.length} cases</span>
        {statusCounts.map(({ status, count }) => (
          <span key={status} className="stats-item">
            <span className={`stats-dot stats-dot-${status}`} />
            <span className="stats-label">{status}</span>
            <span className="stats-count">{count}</span>
          </span>
        ))}
        <button
          type="button"
          className="theme-toggle demo-generate-button"
          onClick={handleGenerateTicket}
          disabled={generationStage !== "idle"}
          aria-busy={generationStage !== "idle"}
        >
          {generationStage === "analyzing" && "Analyzing failing test..."}
          {generationStage === "drafting" && "Drafting ticket..."}
          {generationStage === "idle" && (demoGenerated ? "Reset demo" : "Generate ticket from a failing test")}
        </button>
        <div className="view-toggle" aria-label="Case view">
          <button
            type="button"
            className={`view-toggle-button ${
              caseView === "list" ? "view-toggle-button-active" : ""
            }`}
            onClick={() => setCaseView("list")}
            aria-pressed={caseView === "list"}
          >
            List
          </button>
          <button
            type="button"
            className={`view-toggle-button ${
              caseView === "board" ? "view-toggle-button-active" : ""
            }`}
            onClick={() => setCaseView("board")}
            aria-pressed={caseView === "board"}
          >
            Board
          </button>
        </div>
      </section>
      <main className={`app-main ${caseView === "board" ? "app-main-board" : ""}`}>
        {caseView === "list" ? (
          <>
            <TicketList
              tickets={visibleTickets}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <TicketDetails ticket={selectedTicket} />
          </>
        ) : (
          <BoardView tickets={visibleTickets} onSelectCase={selectFromBoard} />
        )}
      </main>
    </div>
  );
}
