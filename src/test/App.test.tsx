import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import App from "../App";

/**
 * Render the Casefile app for an interaction-focused test.
 *
 * Author: E.W.
 */
function renderCasefile() {
  return render(<App />);
}

describe("Casefile app", () => {
  /**
   * Verify the app identifies itself with the Casefile header.
   * The product name is the primary orientation point for users.
   *
   * Author: E.W.
   */
  test("renders the Casefile header", () => {
    renderCasefile();

    expect(
      screen.getByRole("heading", { level: 1, name: "Casefile" }),
    ).toBeVisible();
  });

  /**
   * Verify the demo hides generated output initially, then reveals and selects it.
   * Fake timers keep the staged local generation flow deterministic for the test.
   *
   * Author: E.W.
   */
  test("reveals the generated ticket after the local demo runs", () => {
    vi.useFakeTimers();

    try {
      renderCasefile();

      const initialTicketList = screen.getByRole("navigation", { name: "Bug tickets" });
      expect(within(initialTicketList).getAllByRole("button")).toHaveLength(4);
      expect(initialTicketList).not.toHaveTextContent("DASH-0012");
      expect(screen.getByText("4 cases")).toBeVisible();

      const generateButton = screen.getByRole("button", {
        name: "Generate ticket from a failing test",
      });
      fireEvent.click(generateButton);

      expect(
        screen.getByRole("button", { name: "Analyzing failing test..." }),
      ).toBeDisabled();

      act(() => {
        vi.advanceTimersByTime(1000);
      });

      expect(
        screen.getByRole("button", { name: "Drafting ticket..." }),
      ).toBeDisabled();

      act(() => {
        vi.advanceTimersByTime(1000);
      });

      const generatedTicketList = screen.getByRole("navigation", { name: "Bug tickets" });
      expect(within(generatedTicketList).getAllByRole("button")).toHaveLength(5);
      expect(generatedTicketList).toHaveTextContent("DASH-0012");
      expect(screen.getByText("5 cases")).toBeVisible();
      expect(screen.getAllByText("AI generated")).toHaveLength(2);
      expect(
        screen.getByRole("heading", { level: 2, name: /Dashboard total/ }),
      ).toBeVisible();

      // Switch views to confirm the revealed ticket also appears on the board.
      fireEvent.click(screen.getByRole("button", { name: "Board" }));
      expect(screen.getByRole("button", { name: /DASH-0012/ })).toBeVisible();

      // Reset hides generated output and clears the detail selection for another run.
      fireEvent.click(screen.getByRole("button", { name: "List" }));
      fireEvent.click(screen.getByRole("button", { name: "Reset demo" }));
      expect(screen.getByText("4 cases")).toBeVisible();
      expect(screen.getByText("Select a case to view the investigation.")).toBeVisible();
      expect(screen.queryByText("DASH-0012")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  /**
   * Verify selecting a ticket updates the detail panel to that case.
   * This protects the main list-to-detail investigation workflow.
   *
   * Author: E.W.
   */
  test("selects a ticket and shows its details in the detail panel", () => {
    renderCasefile();

    const ticketList = screen.getByRole("navigation", { name: "Bug tickets" });

    // Scope the selection query to the ticket list so unrelated buttons cannot match.
    fireEvent.click(
      within(ticketList).getByRole("button", { name: /BRS-002/ }),
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Search filter returns stale results",
      }),
    ).toBeVisible();
    expect(
      screen.getByText(
        "The results list keeps showing old matches after the filter input is cleared.",
      ),
    ).toBeVisible();
  });

  /**
   * Verify the statistics strip reports the four visible sample cases initially.
   * The generated case is excluded until the local demo is started.
   *
   * Author: E.W.
   */
  test("shows the correct total case count in the stats strip", () => {
    renderCasefile();

    const stats = screen.getByRole("region", { name: "Case statistics" });

    expect(stats).toHaveTextContent("4 cases");
  });

  /**
   * Verify replay begins at step one and advances to the next step.
   * This confirms the investigation timeline responds to the primary control.
   *
   * Author: E.W.
   */
  test("starts the replay at step 1 and advances with Next step", () => {
    renderCasefile();

    expect(screen.getByText("Step 1 of 6")).toBeVisible();
    expect(screen.getByRole("heading", { level: 4, name: "Report received" })).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Next step" }));

    expect(screen.getByText("Step 2 of 6")).toBeVisible();
    expect(screen.getByRole("heading", { level: 4, name: "Reproduced issue" })).toBeVisible();
  });

  /**
   * Verify the replay cannot move backward before its first step.
   * Disabling the control makes the timeline boundary clear and prevents invalid navigation.
   *
   * Author: E.W.
   */
  test("disables Previous step on the first replay step", () => {
    renderCasefile();

    expect(screen.getByRole("button", { name: "Previous step" })).toBeDisabled();
  });
});
