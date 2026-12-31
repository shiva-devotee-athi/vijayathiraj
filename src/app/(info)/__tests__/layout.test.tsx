
import React from "react";
import { render, screen } from "@testing-library/react";
import Layout from "@/app/(info)/layout";

jest.mock("@/layout/home/InfoLayout", () => {
  return function MockInfoLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div data-testid="info-layout">
        {children}
      </div>
    );
  };
});

describe("Info Route Layout", () => {
  it("should render InfoLayout component", () => {
    render(
      <Layout>
        <p>Info Content</p>
      </Layout>
    );

    expect(screen.getByTestId("info-layout"))
      .toBeInTheDocument();
  });

  it("should render children correctly", () => {
    render(
      <Layout>
        <p>Education Page</p>
      </Layout>
    );

    expect(screen.getByText("Education Page"))
      .toBeInTheDocument();
  });

  it("should render children inside InfoLayout", () => {
    render(
      <Layout>
        <p>Projects Page</p>
      </Layout>
    );

    expect(screen.getByTestId("info-layout"))
      .toContainElement(screen.getByText("Projects Page"));
  });

  it("should support multiple children", () => {
    render(
      <Layout>
        <p>Education</p>
        <p>Human Resources</p>
        <p>Projects</p>
      </Layout>
    );

    expect(screen.getByText("Education")).toBeInTheDocument();
    expect(screen.getByText("Human Resources")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
  });

  it("should render empty children without errors", () => {
    const { container } = render(<Layout>{null}</Layout>);

    expect(screen.getByTestId("info-layout"))
      .toBeInTheDocument();

    expect(container).toBeInTheDocument();
  });
});
