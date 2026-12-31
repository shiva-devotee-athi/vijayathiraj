
import React from "react";
import { render, screen } from "@testing-library/react";
import Layout from "@/app/(home)/layout";

jest.mock("@/layout/home/HomeLayout", () => {
  return function MockHomeLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div data-testid="home-layout">
        {children}
      </div>
    );
  };
});

describe("Home Route Layout", () => {
  it("should render HomeLayout", () => {
    render(
      <Layout>
        <p>Test Content</p>
      </Layout>
    );

    expect(
      screen.getByTestId("home-layout")
    ).toBeInTheDocument();
  });

  it("should render children inside HomeLayout", () => {
    render(
      <Layout>
        <p>Test Content</p>
      </Layout>
    );

    expect(
      screen.getByText("Test Content")
    ).toBeInTheDocument();
  });

  it("should preserve multiple children", () => {
    render(
      <Layout>
        <p>First Child</p>
        <p>Second Child</p>
      </Layout>
    );

    expect(screen.getByText("First Child"))
      .toBeInTheDocument();

    expect(screen.getByText("Second Child"))
      .toBeInTheDocument();
  });
});
