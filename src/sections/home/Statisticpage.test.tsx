import { render, screen } from "@testing-library/react";
import Statisticpage from "./Statisticpage";

let mockJobSearch = true;

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/information", () => ({
  statistics: [{ number: 1200, label: "Commits" }],
}));
jest.mock("@/utils/utils", () => ({
  get JOB_SEARCH() {
    return mockJobSearch;
  },
}));

describe("Statisticpage", () => {
  beforeEach(() => {
    mockJobSearch = true;
  });

  it("renders the formatted statistics", () => {
    render(<Statisticpage />);

    expect(screen.getByRole("heading", { name: (1200).toLocaleString() })).toBeInTheDocument();
    expect(screen.getByText("Commits")).toBeInTheDocument();
  });

  it("shows Available while job searching", () => {
    render(<Statisticpage />);

    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("shows Not Available otherwise", () => {
    mockJobSearch = false;
    render(<Statisticpage />);

    expect(screen.getByText("Not Available")).toBeInTheDocument();
  });

  it("links to the contact page", () => {
    render(<Statisticpage />);

    expect(screen.getByRole("link", { name: "Contact Me" }))
      .toHaveAttribute("href", "/info/human-resource");
  });
});
