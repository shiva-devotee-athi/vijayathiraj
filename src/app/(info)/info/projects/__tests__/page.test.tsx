
import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "@/app/(info)/info/projects/page";

jest.mock("@/sections/info/Project", () => {
  return function MockProject() {
    return (
      <div data-testid="project-section">
        Project Section
      </div>
    );
  };
});

describe("Project Page", () => {
  it("should render Project component", () => {
    render(<Page />);

    expect(
      screen.getByTestId("project-section")
    ).toBeInTheDocument();
  });

  it("should display project section content", () => {
    render(<Page />);

    expect(
      screen.getByText("Project Section")
    ).toBeInTheDocument();
  });

  it("should render Project as the root content", () => {
    const { container } = render(<Page />);

    expect(container.firstChild).toHaveAttribute(
      "data-testid",
      "project-section"
    );
  });

  it("should render without errors", () => {
    expect(() => render(<Page />)).not.toThrow();
  });
});
