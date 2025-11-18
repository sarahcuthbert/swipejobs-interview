import { describe, test, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra } from "../../../testHelpers.tsx";
import Requirements from "./Requirements.tsx";

describe("Requirements", () => {
  test("renders a list item for each requirement with correct text", () => {
    const requirements = ["Safety Vest", "Hard Hat", "Flashlight"];
    renderWithChakra(<Requirements requirements={requirements} />);

    const displayedListItems = screen.getAllByRole("listitem");
    expect(displayedListItems).toHaveLength(3);
    expect(displayedListItems[0]).toHaveTextContent("- Safety Vest");
    expect(displayedListItems[1]).toHaveTextContent("- Hard Hat");
    expect(displayedListItems[2]).toHaveTextContent("- Flashlight");
  });
});
