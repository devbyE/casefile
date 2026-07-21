import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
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
   * Verify that every seeded case and the generated case are available in the ticket list.
   * The fifth case reflects the generated ticket loaded alongside the four samples.
   *
   * Author: E.W.
   */
  test("renders all sample and generated cases in the ticket list", () => {
    renderCasefile();

    const ticketList = screen.getByRole("navigation", { name: "Bug tickets" });
    const ticketButtons = within(ticketList).getAllByRole("button");

    expect(ticketButtons).toHaveLength(5);
    expect(ticketList).toHaveTextContent("BRS-001");
    expect(ticketList).toHaveTextContent("BRS-002");
    expect(ticketList).toHaveTextContent("BRS-003");
    expect(ticketList).toHaveTextContent("BRS-004");
    expect(ticketList).toHaveTextContent("DASH-0012");
    expect(ticketList).toHaveTextContent("AI generated");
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
   * Verify the statistics strip reports the number of loaded cases.
   * The total includes the generated case and gives users an immediate check on queue scope.
   *
   * Author: E.W.
   */
  test("shows the correct total case count in the stats strip", () => {
    renderCasefile();

    const stats = screen.getByRole("region", { name: "Case statistics" });

    expect(stats).toHaveTextContent("5 cases");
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
