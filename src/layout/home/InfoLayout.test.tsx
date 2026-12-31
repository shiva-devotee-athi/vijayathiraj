
import React from "react";
import { render, screen } from "@testing-library/react";
import InfoLayout from "@/layout/home/InfoLayout";

jest.mock("@/sections/header/InfoHeader", () => {
  return function MockInfoHeader() {
    return (
      <header data-testid="info-header">
        Info Header
      </header>
    );
  };
});

jest.mock("@/sections/footer/InfoFooter", () => {
  return function MockInfoFooter() {
    return (
      <footer data-testid="info-footer">
        Info Footer
      </footer>
    );
  };
});

describe("InfoLayout Component", () => {
  it("should render InfoHeader", () => {
    render(
      <InfoLayout>
        <p>Info Content</p>
      </InfoLayout>
    );

    expect(screen.getByTestId("info-header"))
      .toBeInTheDocument();
  });

  it("should render InfoFooter", () => {
    render(
      <InfoLayout>
        <p>Info Content</p>
      </InfoLayout>
    );

    expect(screen.getByTestId("info-footer"))
      .toBeInTheDocument();
  });

  it("should render children correctly", () => {
    render(
      <InfoLayout>
        <p>Education Content</p>
      </InfoLayout>
    );

    expect(screen.getByText("Education Content"))
      .toBeInTheDocument();
  });

  it("should render children inside main element", () => {
    render(
      <InfoLayout>
        <p>Projects Content</p>
      </InfoLayout>
    );

    expect(screen.getByRole("main"))
      .toContainElement(screen.getByText("Projects Content"));
  });

  it("should apply w-full class to main element", () => {
    render(
      <InfoLayout>
        <p>Info Content</p>
      </InfoLayout>
    );

    expect(screen.getByRole("main"))
      .toHaveClass("w-full");
  });

  it("should render header, main and footer in correct order", () => {
    const { container } = render(
      <InfoLayout>
        <p>Info Content</p>
      </InfoLayout>
    );

    const elements = Array.from(
      container.childNodes
    );

    expect(elements[0]).toHaveAttribute(
      "data-testid",
      "info-header"
    );

    expect(elements[1].nodeName).toBe("MAIN");

    expect(elements[2]).toHaveAttribute(
      "data-testid",
      "info-footer"
    );
  });

  it("should support multiple children", () => {
    render(
      <InfoLayout>
        <p>First Section</p>
        <p>Second Section</p>
      </InfoLayout>
    );

    expect(screen.getByText("First Section"))
      .toBeInTheDocument();

    expect(screen.getByText("Second Section"))
      .toBeInTheDocument();
  });

  it("should render without children", () => {
    render(<InfoLayout>{null}</InfoLayout>);

    expect(screen.getByTestId("info-header"))
      .toBeInTheDocument();

    expect(screen.getByRole("main"))
      .toBeEmptyDOMElement();

    expect(screen.getByTestId("info-footer"))
      .toBeInTheDocument();
  });
});
