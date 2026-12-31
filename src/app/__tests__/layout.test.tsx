
import React from "react";
import { render, screen } from "@testing-library/react";
import RootLayout, {
  metadata,
} from "@/app/layout";

jest.mock("@/components/Providers", () => {
  return function MockProviders({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div data-testid="providers">
        {children}
      </div>
    );
  };
});

// RootLayout renders <html>, so mount it on the document, not inside a <div>.
const renderLayout = () =>
  render(
    <RootLayout>
      <div>Application Content</div>
    </RootLayout>,
    { container: document as unknown as HTMLElement }
  );

describe("Root Layout", () => {
  it("should render the Providers component", () => {
    renderLayout();

    expect(
      screen.getByTestId("providers")
    ).toBeInTheDocument();
  });

  it("should render children inside Providers", () => {
    renderLayout();

    expect(
      screen.getByText("Application Content")
    ).toBeInTheDocument();
  });

  it("should render the HTML document with English language", () => {
    renderLayout();

    expect(document.documentElement)
      .toHaveAttribute("lang", "en");
  });

  it("should render the body element", () => {
    renderLayout();

    expect(document.body).toBeInTheDocument();
  });

  it("should render the correct page title metadata", () => {
    expect(metadata.title).toBe("Vijay Athiraj");
  });

  it("should contain the portfolio description", () => {
    expect(metadata.description).toContain(
      "Full stack developer"
    );
  });

  it("should contain the correct metadata base URL", () => {
    expect(metadata.metadataBase?.toString()).toBe(
      "https://vijayathiraj.vercel.app/"
    );
  });

  it("should contain OpenGraph metadata", () => {
    expect(metadata.openGraph).toMatchObject({
      title: "Vijay Athiraj",
      siteName: "Vijay Athiraj",
      type: "website",
      locale: "en_US",
    });
  });

  it("should contain Twitter card metadata", () => {
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Vijay Athiraj",
    });
  });

  it("should contain author information", () => {
    expect(metadata.authors).toEqual([
      { name: "Vijay Athiraj" },
    ]);
  });

  it("should contain keywords", () => {
    expect(metadata.keywords).toContain("React");
    expect(metadata.keywords).toContain("Next.js");
    expect(metadata.keywords).toContain(
      "Full stack developer"
    );
  });
});
