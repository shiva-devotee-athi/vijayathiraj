import { render, screen } from "@testing-library/react";
import HeroInfo from "./HeroInfo";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));

describe("HeroInfo", () => {
  it("renders the title and breadcrumb links", () => {
    render(<HeroInfo title="Projects" href="/info/projects" />);

    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/info/projects");
  });

  it("uses the default background class and accepts a custom one", () => {
    const { container, rerender } = render(<HeroInfo title="A" href="/a" />);
    expect(container.querySelector("section")).toHaveClass("human-resource-bg");

    rerender(<HeroInfo title="A" href="/a" imgClass="custom-bg" />);
    expect(container.querySelector("section")).toHaveClass("custom-bg");
  });
});
