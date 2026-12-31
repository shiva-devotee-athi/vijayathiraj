import { act, fireEvent, render, screen } from "@testing-library/react";
import NewHeroPage from "./NewHeroPage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/navigation", () => ({
  socialIcons: [{ href: "https://github.com/x", ariaLabel: "GitHub", icon: "gh" }],
}));

// One 100ms tick at a time; a full slide takes 101 ticks.
const tick = (count: number) => {
  for (let i = 0; i < count; i++) {
    act(() => {
      jest.advanceTimersByTime(100);
    });
  }
};

const slide = (n: number) => screen.getByRole("img", { name: `Hero Piece ${n}` });

describe("NewHeroPage", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("renders the titles, social link and first slide", () => {
    render(<NewHeroPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(2);
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(slide(1)).toBeInTheDocument();
  });

  it("advances the carousel and wraps around", () => {
    render(<NewHeroPage />);

    tick(101);
    expect(slide(2)).toBeInTheDocument();

    tick(303);
    expect(slide(1)).toBeInTheDocument();
  });

  it("pauses on hover and resumes on leave", () => {
    render(<NewHeroPage />);
    const carousel = slide(1).closest(".cursor-pointer")!;

    fireEvent.mouseEnter(carousel);
    tick(150);
    expect(slide(1)).toBeInTheDocument();

    fireEvent.mouseLeave(carousel);
    tick(101);
    expect(slide(2)).toBeInTheDocument();
  });
});
