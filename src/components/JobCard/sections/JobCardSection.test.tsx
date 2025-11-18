import { describe, test, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra } from "../../../testHelpers.tsx";
import JobCardSection from "./JobCardSection.tsx";

describe("JobCardSection", () => {
  test("renders title, icon and body", () => {
    renderWithChakra(
      <JobCardSection title="A Section" icon={<p>icon</p>} body={<p>section text</p>} />,
    );

    expect(screen.getByText("A Section")).toBeInTheDocument();
    expect(screen.getByText("icon")).toBeInTheDocument();
    expect(screen.getByText("section text")).toBeInTheDocument();
  });
});
