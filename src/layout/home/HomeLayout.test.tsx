
import React from "react";
import { render, screen } from "@testing-library/react";
import HomeLayout from "@/layout/home/HomeLayout";

jest.mock("@/sections/header/Header", () => {
  return function MockHeader() {
    return (
      <header data-testid="home-header">
        Home Header
      </header>
    );
  };
});

jest.mock("@/sections/footer/Footer", () => {
  return function MockFooter() {
    return (
      <footer data-testid="home-footer">
        Home Footer
      </footer>
    );
  };
});

describe("HomeLayout Component", () => {
  it("should render Header component", () => {
    render(
      <HomeLayout>
        <p>Home Content</p>
      </HomeLayout>
    );

    expect(screen.getByTestId("home-header"))
      .toBeInTheDocument();
  });

  it("should render Footer component", () => {
    render(
      <HomeLayout>
        <p>Home Content</p>
      </HomeLayout>
    );

    expect(screen.getByTestId("home-footer"))
      .toBeInTheDocument();
  });

  it("should render children correctly", () => {
    render(
      <HomeLayout>
        <p>Portfolio Content</p>
      </HomeLayout>
    );

    expect(screen.getByText("Portfolio Content"))
      .toBeInTheDocument();
  });

  it("should render children inside main element", () => {
    render(
      <HomeLayout>
        <p>Main Page Content</p>
      </HomeLayout>
    );

    expect(screen.getByRole("main"))
      .toContainElement(screen.getByText("Main Page Content"));
  });

  it("should apply w-full class to main element", () => {
    render(
      <HomeLayout>
        <p>Home Content</p>
      </HomeLayout>
    );

    expect(screen.getByRole("main"))
      .toHaveClass("w-full");
  });

  it("should render Header, main and Footer in correct order", () => {
    const { container } = render(
      <HomeLayout>
        <p>Home Content</p>
      </HomeLayout>
    );

    const elements = Array.from(
      container.childNodes
    );

    expect(elements[0]).toHaveAttribute(
      "data-testid",
      "home-header"
    );

    expect(elements[1].nodeName).toBe("MAIN");

    expect(elements[2]).toHaveAttribute(
      "data-testid",
      "home-footer"
    );
  });

  it("should support multiple children", () => {
    render(
      <HomeLayout>
        <p>First Section</p>
        <p>Second Section</p>
      </HomeLayout>
    );

    expect(screen.getByText("First Section"))
      .toBeInTheDocument();

    expect(screen.getByText("Second Section"))
      .toBeInTheDocument();
  });

  it("should render without children", () => {
    render(<HomeLayout>{null}</HomeLayout>);

    expect(screen.getByTestId("home-header"))
      .toBeInTheDocument();

    expect(screen.getByRole("main"))
      .toBeEmptyDOMElement();

    expect(screen.getByTestId("home-footer"))
      .toBeInTheDocument();
  });
});
