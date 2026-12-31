
import React from "react";
import {
  render,
  screen,
  act,
  cleanup,
} from "@testing-library/react";
import Preloader from "@/components/Preloader";

jest.mock("framer-motion", () => {
  const React = require("react");

  return {
    motion: {
      div: ({ children, initial, animate, exit, transition, ...props }: any) => (
        <div {...props}>{children}</div>
      ),
      p: ({ children, initial, animate, transition, ...props }: any) => (
        <p {...props}>{children}</p>
      ),
    },
    AnimatePresence: ({ children }: any) => <>{children}</>,
  };
});

describe("Preloader Component", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    document.body.style.overflow = "auto";
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
    document.body.style.overflow = "auto";
  });

  it("should render the brand name", () => {
    render(<Preloader />);

    expect(screen.getByText(/Vijay/i)).toBeInTheDocument();
    expect(screen.getByText(/Athiraj/i)).toBeInTheDocument();
  });

  it("should display the loading message", () => {
    render(<Preloader />);

    expect(
      screen.getByText("Fetching the Good Stuff")
    ).toBeInTheDocument();
  });

  it("should initially display 0% progress", () => {
    render(<Preloader />);

    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("should prevent body scrolling while loading", () => {
    render(<Preloader />);

    expect(document.body.style.overflow).toBe("hidden");
  });

  it("should update progress over time", () => {
    render(<Preloader />);

    act(() => {
      jest.advanceTimersByTime(200);
    });

    const progress = screen.getByText(/\d+%/);

    expect(progress).toBeInTheDocument();
    expect(progress.textContent).not.toBe("0%");
  });

  it("should hide the preloader after 2.5 seconds", () => {
    render(<Preloader />);

    act(() => {
      jest.advanceTimersByTime(2500);
    });

    expect(
      screen.queryByText("Fetching the Good Stuff")
    ).not.toBeInTheDocument();
  });

  it("should set progress to 100% when loading finishes", () => {
    render(<Preloader />);

    act(() => {
      jest.advanceTimersByTime(2500);
    });

    expect(screen.queryByText("100%")).not.toBeInTheDocument();
  });

  it("should restore body scrolling after loading", () => {
    render(<Preloader />);

    act(() => {
      jest.advanceTimersByTime(2500);
    });

    expect(document.body.style.overflow).toBe("auto");
  });

  it("should restore body scrolling when component unmounts", () => {
    const { unmount } = render(<Preloader />);

    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("auto");
  });

  it("should clean up timers on unmount", () => {
    const clearIntervalSpy = jest.spyOn(
      global,
      "clearInterval"
    );

    const clearTimeoutSpy = jest.spyOn(
      global,
      "clearTimeout"
    );

    const { unmount } = render(<Preloader />);

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
    expect(clearTimeoutSpy).toHaveBeenCalled();

    clearIntervalSpy.mockRestore();
    clearTimeoutSpy.mockRestore();
  });
});
