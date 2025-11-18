import { describe, test, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra } from "../../../testHelpers.tsx";
import Location from "./Location.tsx";

describe("Location", () => {
  test("renders address and miles to travel when provided", () => {
    const address = {
      formattedAddress: "123 Main Street, 60654",
    };

    renderWithChakra(<Location address={address} milesToTravel={55} />);

    expect(screen.getByText("123 Main Street, 60654")).toBeInTheDocument();
    expect(screen.getByText("55 miles from your job search location")).toBeInTheDocument();
  });

  test("renders only address if miles to travel not provided", () => {
    const address = {
      formattedAddress: "123 Main Street, 60654",
    };

    renderWithChakra(<Location address={address} />);

    expect(screen.getByText("123 Main Street, 60654")).toBeInTheDocument();
    expect(screen.queryByText("miles from your job search location")).not.toBeInTheDocument();
  });
});
