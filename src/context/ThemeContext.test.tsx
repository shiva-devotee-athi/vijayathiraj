
import React from "react";
import {
  render,
  screen,
  act,
} from "@testing-library/react";

import {
  ThemeProvider,
  useTheme,
} from "@/context/ThemeContext";

jest.mock("@/hooks/useDarkMode", () => ({
  __esModule: true,
  default: jest.fn(),
}));

import useDarkMode from "@/hooks/useDarkMode";

const mockUseDarkMode = useDarkMode as jest.Mock;

const TestComponent = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <span data-testid="theme">{theme}</span>

      <button onClick={() => setTheme("dark")}>
        Dark Mode
      </button>

      <button onClick={() => setTheme("light")}>
        Light Mode
      </button>
    </div>
  );
};

describe("ThemeContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should provide the initial light theme", () => {
    const setTheme = jest.fn();

    mockUseDarkMode.mockReturnValue([
      "light",
      setTheme,
    ]);

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme"))
      .toHaveTextContent("light");
  });

  it("should provide the initial dark theme", () => {
    const setTheme = jest.fn();

    mockUseDarkMode.mockReturnValue([
      "dark",
      setTheme,
    ]);

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme"))
      .toHaveTextContent("dark");
  });

  it("should call setTheme when dark mode is selected", () => {
    const setTheme = jest.fn();

    mockUseDarkMode.mockReturnValue([
      "light",
      setTheme,
    ]);

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    act(() => {
      screen.getByRole("button", {
        name: "Dark Mode",
      }).click();
    });

    expect(setTheme).toHaveBeenCalledWith("dark");
  });

  it("should call setTheme when light mode is selected", () => {
    const setTheme = jest.fn();

    mockUseDarkMode.mockReturnValue([
      "dark",
      setTheme,
    ]);

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    act(() => {
      screen.getByRole("button", {
        name: "Light Mode",
      }).click();
    });

    expect(setTheme).toHaveBeenCalledWith("light");
  });

  it("should throw an error when useTheme is used outside ThemeProvider", () => {
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow(
      "useTheme must be used within a ThemeProvider"
    );

    consoleError.mockRestore();
  });

  it("should call useDarkMode when ThemeProvider mounts", () => {
    mockUseDarkMode.mockReturnValue([
      "light",
      jest.fn(),
    ]);

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(mockUseDarkMode).toHaveBeenCalledTimes(1);
  });
});
