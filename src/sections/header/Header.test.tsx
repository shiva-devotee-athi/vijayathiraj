
import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
  cleanup,
} from "@testing-library/react";

import Header from "./Header";
import { headerLinks } from "@/data/navigation";

const mockSetTheme = jest.fn();
const mockToggleOpen = jest.fn();

let mockTheme = "light";
let mockIsSmallDevice = false;
let mockIsOpen = false;

const mockObserve = jest.fn();
const mockDisconnect = jest.fn();

let intersectionCallback: IntersectionObserverCallback;

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("@/hooks/useMediaQuery", () => ({
  useMediaQuery: () => mockIsSmallDevice,
}));

jest.mock("@/context/ThemeContext", () => ({
  useTheme: () => ({
    theme: mockTheme,
    setTheme: mockSetTheme,
  }),
}));

jest.mock("@/data/navigation", () => ({
  headerLinks: [
    { href: "#hero", title: "Home" },
    { href: "#about", title: "About" },
    { href: "#projects", title: "Projects" },
  ],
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
  // Strips animation-only props, which React warns about on DOM elements.
  ...require("@/test-utils/motionMock"),
  useCycle: () => [
    mockIsOpen,
    mockToggleOpen,
  ],
}));

jest.mock("@/components/navbar/Navigation", () => ({
  Navigation: () => (
    <div data-testid="mobile-navigation">
      Mobile Navigation
    </div>
  ),
}));

jest.mock("@/components/navbar/MenuToggle", () => ({
  MenuToggle: ({ toggle }: any) => (
    <button
      data-testid="menu-toggle"
      onClick={toggle}
    >
      Toggle Menu
    </button>
  ),
}));

jest.mock("@/components/navbar/MenuDropdown", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="menu-dropdown">
      Menu Dropdown
    </div>
  ),
}));

jest.mock("@/styles/css/nav_page.css", () => ({}));
jest.mock("@/styles/scss/theme_switch.scss", () => ({}));
jest.mock("@/styles/scss/mobile_nav_bar.scss", () => ({}));

describe("Header Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockTheme = "light";
    mockIsSmallDevice = false;
    mockIsOpen = false;

    Object.defineProperty(window, "scrollY", {
      writable: true,
      configurable: true,
      value: 0,
    });

    window.HTMLElement.prototype.scrollIntoView =
      jest.fn();

    // jsdom does not implement media playback.
    jest.spyOn(window.HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    jest.spyOn(window.HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

    global.IntersectionObserver = jest.fn(
      (callback: IntersectionObserverCallback) => {
        intersectionCallback = callback;

        return {
          observe: mockObserve,
          disconnect: mockDisconnect,
          unobserve: jest.fn(),
          root: null,
          rootMargin: "",
          thresholds: [0.6],
          takeRecords: jest.fn(),
        };
      }
    ) as any;

    document.body.style.overflow = "auto";

    document.body.innerHTML = `
      <div id="hero"></div>
      <div id="about"></div>
      <div id="projects"></div>
    `;
  });

  afterEach(() => {
    cleanup();
  });

  test("renders Header component successfully", () => {
    render(<Header />);

    expect(
      document.querySelector("header")
    ).toBeInTheDocument();
  });

  test("renders VJSHRI logo", () => {
    render(<Header />);

    const logo = screen.getByRole("link", {
      name: "logo text",
    });

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("href", "/");
    expect(logo).toHaveTextContent("VJSHRI");
  });

  test("renders navigation links", () => {
    render(<Header />);

    headerLinks.forEach((link) => {
      expect(
        screen.getByText(link.title)
      ).toBeInTheDocument();
    });
  });

  test("renders MenuDropdown component", () => {
    render(<Header />);

    expect(
      screen.getByTestId("menu-dropdown")
    ).toBeInTheDocument();
  });

  test("renders navigation buttons", () => {
    render(<Header />);

    expect(
      screen.getAllByRole("button", {
        name: "Nav Link",
      })
    ).toHaveLength(headerLinks.length);
  });

  test("scrolls to selected navigation section", () => {
    const scrollMock = jest.fn();

    document.querySelector("#about")!.scrollIntoView =
      scrollMock;

    render(<Header />);

    fireEvent.click(
      screen.getByText("About")
    );

    expect(scrollMock).toHaveBeenCalledWith({
      behavior: "smooth",
    });
  });

  test("does not throw when navigation target does not exist", () => {
    document.querySelector("#projects")!.remove();

    render(<Header />);

    expect(() => {
      fireEvent.click(screen.getByText("Projects"));
    }).not.toThrow();
  });

  test("renders light theme checkbox as unchecked", () => {
    render(<Header />);

    const themeToggle = screen.getByLabelText(
      "Toggle Dark Mode"
    );

    expect(themeToggle).not.toBeChecked();
  });

  test("calls setTheme with dark when theme toggle is clicked", () => {
    render(<Header />);

    fireEvent.click(
      screen.getByLabelText("Toggle Dark Mode")
    );

    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  test("calls setTheme with light when current theme is dark", () => {
    mockTheme = "dark";

    render(<Header />);

    const themeToggle = screen.getByLabelText(
      "Toggle Dark Mode"
    );

    expect(themeToggle).toBeChecked();

    fireEvent.click(themeToggle);

    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  test("renders music control", () => {
    render(<Header />);

    expect(
      screen.getByLabelText("Play background music")
    ).toBeInTheDocument();
  });

  test("renders background audio element", () => {
    render(<Header />);

    const audio = document.querySelector("audio");

    expect(audio).toBeInTheDocument();
    expect(audio).toHaveAttribute(
      "src",
      "/audios/naruto_bgm.mp3"
    );
  });

  test("updates music control when clicked", () => {
    render(<Header />);

    const musicToggle = screen.getByLabelText(
      "Play background music"
    );

    fireEvent.click(musicToggle);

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

    render(<Header />);

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function)
    );

    addEventListenerSpy.mockRestore();
  });

  test("adds scrolled class when scroll position exceeds 150", () => {
    render(<Header />);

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

  test("adds awake class when scroll position exceeds 350", () => {
    render(<Header />);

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

  test("adds sleep class when scroll position is below 350", () => {
    render(<Header />);

    expect(
      document.querySelector("#ftco-navbar")
    ).toHaveClass("sleep");
  });

  test("initializes IntersectionObserver", () => {
    render(<Header />);

    expect(
      global.IntersectionObserver
    ).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.6 }
    );

    expect(mockObserve).toHaveBeenCalledTimes(
      headerLinks.length
    );
  });

  test("updates active section when intersection occurs", () => {
    render(<Header />);

    act(() => {
      intersectionCallback(
        [
          {
            isIntersecting: true,
            target: document.querySelector("#about")!,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });

    const aboutButton = screen.getByText("About")
      .closest("button");

    expect(aboutButton).toHaveClass("active");
  });

  test("disconnects IntersectionObserver on unmount", () => {
    const { unmount } = render(<Header />);

    unmount();

    expect(mockDisconnect).toHaveBeenCalled();
  });

  test("renders mobile navigation on small devices", () => {
    mockIsSmallDevice = true;

    render(<Header />);

    expect(
      screen.getByTestId("mobile-navigation")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("menu-toggle")
    ).toBeInTheDocument();
  });

  test("does not render mobile navigation on desktop", () => {
    mockIsSmallDevice = false;

    render(<Header />);

    expect(
      screen.queryByTestId("mobile-navigation")
    ).not.toBeInTheDocument();
  });

  test("calls toggleOpen when mobile menu button is clicked", () => {
    mockIsSmallDevice = true;

    render(<Header />);

    fireEvent.click(
      screen.getByTestId("menu-toggle")
    );

    expect(mockToggleOpen).toHaveBeenCalled();
  });

  test("sets body overflow to hidden when mobile menu is open", () => {
    mockIsSmallDevice = true;
    mockIsOpen = true;

    render(<Header />);

    expect(document.body.style.overflow).toBe("hidden");
  });

  test("sets body overflow to auto when mobile menu is closed", () => {
    mockIsSmallDevice = true;
    mockIsOpen = false;

    render(<Header />);

    expect(document.body.style.overflow).toBe("auto");
  });
});
