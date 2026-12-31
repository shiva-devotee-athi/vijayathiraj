
import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "@/app/(info)/info/human-resource/page";

jest.mock("@/sections/info/HumanResource", () => {
  return function MockHumanResource() {
    return (
      <div data-testid="human-resource-section">
        Human Resource Section
      </div>
    );
  };
});

describe("Human Resource Page", () => {
  it("should render HumanResource component", () => {
    render(<Page />);

    expect(
      screen.getByTestId("human-resource-section")
    ).toBeInTheDocument();
  });

  it("should display human resource section content", () => {
    render(<Page />);

    expect(
      screen.getByText("Human Resource Section")
    ).toBeInTheDocument();
  });

  it("should render HumanResource as the root content", () => {
    const { container } = render(<Page />);

    expect(container.firstChild).toHaveAttribute(
      "data-testid",
      "human-resource-section"
    );
  });

  it("should render without errors", () => {
    expect(() => render(<Page />)).not.toThrow();
  });
});
