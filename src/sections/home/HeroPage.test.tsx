import { render, screen } from "@testing-library/react";
import HeroPage from "./HeroPage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/navigation", () => ({
  socialIcons: [{ href: "https://github.com/x", ariaLabel: "GitHub", icon: "gh" }],
}));

describe("HeroPage", () => {
  it("renders the mobile and desktop titles", () => {
    render(<HeroPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(2);
    expect(screen.getAllByText("FULL STACK")).toHaveLength(2);
  });

  it("renders the social links safely", () => {
    render(<HeroPage />);
    const link = screen.getByRole("link", { name: "GitHub" });

    expect(link).toHaveAttribute("href", "https://github.com/x");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the three artwork pieces", () => {
    render(<HeroPage />);

    expect(screen.getAllByAltText(/Obito from Naruto Piece/)).toHaveLength(3);
  });
});
