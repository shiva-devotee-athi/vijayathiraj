
import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "@/app/(info)/info/education/page";

jest.mock("@/sections/info/Education", () => {
  return function MockEducation() {
    return (
      <div data-testid="education-section">
        Education Section
      </div>
    );
  };
});

describe("Education Page", () => {
  it("should render Education component", () => {
    render(<Page />);

    expect(
      screen.getByTestId("education-section")
    ).toBeInTheDocument();
  });

  it("should display education section content", () => {
    render(<Page />);

    expect(
      screen.getByText("Education Section")
    ).toBeInTheDocument();
  });

  it("should render Education as the root content", () => {
    const { container } = render(<Page />);

    expect(container.firstChild).toHaveAttribute(
      "data-testid",
      "education-section"
    );
  });

  it("should render without errors", () => {
    expect(() => render(<Page />)).not.toThrow();
  });
});
