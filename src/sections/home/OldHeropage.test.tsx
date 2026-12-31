import { act, fireEvent, render, screen } from "@testing-library/react";
import OldHeropage from "./OldHeropage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("OldHeropage", () => {
  let play: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    play = jest.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it("renders the name, greeting and hero image", () => {
    render(<OldHeropage />);

    expect(screen.getByRole("heading", { name: "VIJAY ATHI RAJ" })).toBeInTheDocument();
    expect(screen.getByText("portfolio")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "hero-img" })).toBeInTheDocument();
  });

  it("activates Kamui with audio for five seconds", () => {
    render(<OldHeropage />);
    const toggle = screen.getByRole("checkbox", { name: "Kamui Activator" });
    const wrapper = screen.getByRole("img", { name: "hero-img" }).parentElement;

    fireEvent.click(toggle);
    expect(toggle).toBeChecked();
    expect(wrapper).toHaveClass("before:!block");
    expect(play).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(toggle).not.toBeChecked();
    expect(wrapper).toHaveClass("before:!hidden");
  });
});
