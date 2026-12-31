
import React from "react";
import { render, screen } from "@testing-library/react";
import Providers from "@/components/Providers";

const mockThemeProvider = jest.fn();

jest.mock("@/context/ThemeContext", () => ({
  ThemeProvider: ({ children }: any) => {
    mockThemeProvider();

    return (
      <div data-testid="theme-provider">
        {children}
      </div>
    );
  },
}));

jest.mock("@/components/Preloader", () => {
  return function MockPreloader() {
    return <div data-testid="preloader">Preloader</div>;
  };
});

jest.mock("react-i18next", () => ({
  I18nextProvider: ({ children }: any) => (
    <div data-testid="i18next-provider">
      {children}
    </div>
  ),
}));

jest.mock("react-toastify", () => ({
  ToastContainer: (props: any) => (
    <div
      data-testid="toast-container"
      data-position={props.position}
      data-auto-close={String(props.autoClose)}
      data-theme={props.theme}
      data-hide-progress={String(props.hideProgressBar)}
    />
  ),
}));

jest.mock("i18next", () => ({
  __esModule: true,
  default: {},
}));

jest.mock("@/i18n/config", () => ({}));

describe("Providers Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render children correctly", () => {
    render(
      <Providers>
        <div>Application Content</div>
      </Providers>
    );

    expect(
      screen.getByText("Application Content")
    ).toBeInTheDocument();
  });

  it("should render I18nextProvider", () => {
    render(
      <Providers>
        <div>Content</div>
      </Providers>
    );

    expect(
      screen.getByTestId("i18next-provider")
    ).toBeInTheDocument();
  });

  it("should render ThemeProvider", () => {
    render(
      <Providers>
        <div>Content</div>
      </Providers>
    );

    expect(
      screen.getByTestId("theme-provider")
    ).toBeInTheDocument();
  });

  it("should render Preloader", () => {
    render(
      <Providers>
        <div>Content</div>
      </Providers>
    );

    expect(
      screen.getByTestId("preloader")
    ).toBeInTheDocument();
  });

  it("should render ToastContainer", () => {
    render(
      <Providers>
        <div>Content</div>
      </Providers>
    );

    expect(
      screen.getByTestId("toast-container")
    ).toBeInTheDocument();
  });

  it("should configure ToastContainer correctly", () => {
    render(
      <Providers>
        <div>Content</div>
      </Providers>
    );

    const toast = screen.getByTestId("toast-container");

    expect(toast).toHaveAttribute(
      "data-position",
      "top-right"
    );

    expect(toast).toHaveAttribute(
      "data-auto-close",
      "false"
    );

    expect(toast).toHaveAttribute(
      "data-theme",
      "colored"
    );

    expect(toast).toHaveAttribute(
      "data-hide-progress",
      "true"
    );
  });
});
