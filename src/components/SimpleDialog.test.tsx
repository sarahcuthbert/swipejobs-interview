import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithChakra } from "../testHelpers.tsx";
import SimpleDialog from "./SimpleDialog.tsx";

describe("SimpleDialog", () => {
  const setIsOpen = vi.fn();
  const onConfirm = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders title and message when open", () => {
    renderWithChakra(
      <SimpleDialog
        isOpen={true}
        setIsOpen={setIsOpen}
        dialogTitle="A Title"
        dialogMessage="A Message"
        onConfirm={onConfirm}
      />,
    );

    expect(screen.getByText("A Title")).toBeInTheDocument();
    expect(screen.getByText("A Message")).toBeInTheDocument();
  });

  test("does not render content when closed", () => {
    renderWithChakra(
      <SimpleDialog
        isOpen={false}
        setIsOpen={setIsOpen}
        dialogTitle="A Title"
        dialogMessage="A Message"
        onConfirm={onConfirm}
      />,
    );

    expect(screen.queryByText("A Title")).toBeNull();
    expect(screen.queryByText("A Message")).toBeNull();
  });

  test('"View Next Job" button calls onConfirm and closes dialog', () => {
    renderWithChakra(
      <SimpleDialog
        isOpen={true}
        setIsOpen={setIsOpen}
        dialogTitle="Title"
        dialogMessage="Message"
        onConfirm={onConfirm}
      />,
    );

    fireEvent.click(screen.getByText("View Next Job"));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });
});
