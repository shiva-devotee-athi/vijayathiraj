
import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "@/app/(home)/page";

jest.mock("@/sections/home/Mainpage", () => {
  return function MockMainpage() {
    return (
      <div data-testid="mainpage">
        Main Page Content
      </div>
    );
  };
});

describe("Home Page", () => {
  it("should render Mainpage component", () => {
    render(<Page />);

    expect(
      screen.getByTestId("mainpage")
    ).toBeInTheDocument();
  });

  it("should display main page content", () => {
    render(<Page />);

    expect(
      screen.getByText("Main Page Content")
    ).toBeInTheDocument();
  });

  it("should render Mainpage as the root content", () => {
    const { container } = render(<Page />);

    expect(container.firstChild).toHaveAttribute(
      "data-testid",
      "mainpage"
    );
  });
});
