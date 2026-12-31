
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import MenuDropdown from "./MenuDropdown";
import { languages } from "@/data/navigation";
import i18next from "i18next";

jest.mock("i18next", () => ({
  __esModule: true,
  default: {
    changeLanguage: jest.fn(),
  },
}));

describe("MenuDropdown Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("should render language dropdown button", () => {
    render(<MenuDropdown />);

    expect(
      screen.getByRole("button", { name: "menu-button" })
    ).toBeInTheDocument();
  });

  it("should not display languages initially", () => {
    render(<MenuDropdown />);

    expect(
      screen.queryByRole("menu")
    ).not.toBeInTheDocument();
  });

  it("should open dropdown when button is clicked", () => {
    render(<MenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("should display all available languages", () => {
    render(<MenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    languages.forEach((lang) => {
      expect(
        screen.getByText(lang.label)
      ).toBeInTheDocument();
    });
  });

  it("should change language when language is selected", () => {
    render(<MenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    fireEvent.click(screen.getByText(languages[0].label));

    expect(i18next.changeLanguage).toHaveBeenCalledWith(
      languages[0].value
    );
  });

  it("should save selected language in localStorage", () => {
    render(<MenuDropdown />);

    fireEvent.click(
      screen.getByRole("button", { name: "menu-button" })
    );

    fireEvent.click(screen.getByText(languages[0].label));

    expect(localStorage.getItem("site-lang")).toBe(
      languages[0].value
    );
  });

  it("should close dropdown when clicking outside", async () => {
    render(<MenuDropdown />);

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

  it("should close dropdown when toggle button is clicked again", () => {
    render(<MenuDropdown />);

    const button = screen.getByRole("button", {
      name: "menu-button",
    });

    fireEvent.click(button);

    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.click(button);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
