
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import InfoLangMenuDropdown from "./InfoLangMenuDropdown";
import { languages } from "@/data/navigation";
import i18next from "i18next";

jest.mock("i18next", () => ({
  __esModule: true,
  default: {
    changeLanguage: jest.fn(),
  },
}));

describe("InfoLangMenuDropdown Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("should render language button", () => {
    render(<InfoLangMenuDropdown />);

    expect(
      screen.getByRole("button", { name: "menu-button" })
    ).toBeInTheDocument();
  });

  it("should initially hide language options", () => {
    render(<InfoLangMenuDropdown />);

    expect(
      screen.queryByRole("menu")
    ).not.toBeInTheDocument();
  });

  it("should open language dropdown on click", () => {
    render(<InfoLangMenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("should render all available languages", () => {
    render(<InfoLangMenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    languages.forEach((lang) => {
      expect(
        screen.getByText(lang.label)
      ).toBeInTheDocument();
    });
  });

  it("should change selected language", () => {
    render(<InfoLangMenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    fireEvent.click(screen.getByText(languages[0].label));

    expect(i18next.changeLanguage).toHaveBeenCalledWith(
      languages[0].value
    );
  });

  it("should store selected language in localStorage", () => {
    render(<InfoLangMenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    fireEvent.click(screen.getByText(languages[0].label));

    expect(localStorage.getItem("site-lang")).toBe(
      languages[0].value
    );
  });

  it("should close dropdown on outside click", async () => {
    render(<InfoLangMenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);

    await waitFor(() => {
      expect(
        screen.queryByRole("menu")
      ).not.toBeInTheDocument();
    });
  });

  it("should close dropdown when clicking button again", () => {
    render(<InfoLangMenuDropdown />);

    const button = screen.getByRole("button", {
      name: "menu-button",
    });

    fireEvent.click(button);
    fireEvent.click(button);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
