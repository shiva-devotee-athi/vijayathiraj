
import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
  cleanup,
} from "@testing-library/react";

import InfoHeader from "./InfoHeader";

const mockSetTheme = jest.fn();

let mockTheme = "light";

jest.mock("@/context/ThemeContext", () => ({
  useTheme: () => ({
    theme: mockTheme,
    setTheme: mockSetTheme,
  }),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

jest.mock("framer-motion", () => ({
  useCycle: () => [false, jest.fn()],
}));

jest.mock("@/components/navbar/InfoLangMenuDropdown", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="info-language-dropdown">
      Language Dropdown
    </div>
  ),
}));

jest.mock("@/styles/css/nav_page.css", () => ({}));
jest.mock("@/styles/scss/theme_switch.scss", () => ({}));
jest.mock("@/styles/scss/mobile_nav_bar.scss", () => ({}));

describe("InfoHeader Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockTheme = "light";

    // jsdom does not implement media playback.
    jest.spyOn(window.HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    jest.spyOn(window.HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

    Object.defineProperty(window, "scrollY", {
      writable: true,
      configurable: true,
      value: 0,
    });

    document.body.style.overflow = "auto";
  });

  afterEach(() => {
    cleanup();
  });

  test("renders InfoHeader component successfully", () => {
    render(<InfoHeader />);

    expect(
      document.querySelector("header")
    ).toBeInTheDocument();
  });

  test("renders VJSHRI logo", () => {
    render(<InfoHeader />);

    const logo = screen.getByRole("link", {
      name: "logo text",
    });

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("href", "/");
    expect(logo).toHaveTextContent("VJSHRI");
  });

  test("renders language dropdown component", () => {
    render(<InfoHeader />);

    expect(
      screen.getByTestId("info-language-dropdown")
    ).toBeInTheDocument();
  });

  test("renders theme toggle checkbox", () => {
    render(<InfoHeader />);

    expect(
      screen.getByLabelText("Toggle Dark Mode")
    ).toBeInTheDocument();
  });

  test("theme checkbox is unchecked in light mode", () => {
    mockTheme = "light";

    render(<InfoHeader />);

    expect(
      screen.getByLabelText("Toggle Dark Mode")
    ).not.toBeChecked();
  });

  test("theme checkbox is checked in dark mode", () => {
    mockTheme = "dark";

    render(<InfoHeader />);

    expect(
      screen.getByLabelText("Toggle Dark Mode")
    ).toBeChecked();
  });

  test("switches theme from light to dark", () => {
    mockTheme = "light";

    render(<InfoHeader />);

    fireEvent.click(
      screen.getByLabelText("Toggle Dark Mode")
    );

    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  test("switches theme from dark to light", () => {
    mockTheme = "dark";

    render(<InfoHeader />);

    fireEvent.click(
      screen.getByLabelText("Toggle Dark Mode")
    );

    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  test("renders background music control", () => {
    render(<InfoHeader />);

    expect(
      screen.getByLabelText("Play background music")
    ).toBeInTheDocument();
  });

  test("renders audio element with correct source", () => {
    render(<InfoHeader />);

    const audio = document.querySelector("audio");

    expect(audio).toBeInTheDocument();

    expect(audio).toHaveAttribute(
      "src",
      "/audios/naruto_bgm.mp3"
    );
  });

  test("updates music checkbox when clicked", () => {
    render(<InfoHeader />);

    fireEvent.click(
      screen.getByLabelText("Play background music")
    );

    // State update occurs in InfoHeader.
    expect(
      screen.getByLabelText("Mute background music")
    ).toBeChecked();
    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  test("registers scroll event listener", () => {
    const addEventListenerSpy = jest.spyOn(
      window,
      "addEventListener"
    );

    render(<InfoHeader />);

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function)
    );

    addEventListenerSpy.mockRestore();
  });

  test("adds scrolled class when scrollY exceeds 150", () => {
    render(<InfoHeader />);

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 200,
    });

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(
      document.querySelector("#ftco-navbar")
    ).toHaveClass("scrolled");
  });

  test("adds awake class when scrollY exceeds 350", () => {
    render(<InfoHeader />);

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 400,
    });

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(
      document.querySelector("#ftco-navbar")
    ).toHaveClass("awake");
  });

  test("adds sleep class when scrollY is below 350", () => {
    render(<InfoHeader />);

    expect(
      document.querySelector("#ftco-navbar")
    ).toHaveClass("sleep");
  });

  test("sets body overflow to auto when menu is closed", () => {
    render(<InfoHeader />);

    expect(document.body.style.overflow).toBe("auto");
  });

  test("renders navigation element", () => {
    render(<InfoHeader />);

    expect(
      document.querySelector("nav#ftco-navbar")
    ).toBeInTheDocument();
  });

  test("does not render desktop navigation links", () => {
    render(<InfoHeader />);

    expect(
      screen.queryByRole("button", {
        name: "Nav Link",
      })
    ).not.toBeInTheDocument();
  });
});
