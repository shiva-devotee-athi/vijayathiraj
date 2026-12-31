import { act, fireEvent, render, screen } from "@testing-library/react";
import HumanResource from "./HumanResource";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("./HeroInfo", () => ({ __esModule: true, default: () => <div /> }));
jest.mock("@/context/ThemeContext", () => ({
  useTheme: () => ({ theme: "light" }),
}));
jest.mock("@/data/humanResource", () => ({
  education: [{ title: "BSc Maths", date: "2020", score: 7.29, scoreType: "CGPA" }],
  experience: [
    { company: "Acme", role: "Developer", from: new Date(2022, 0, 1), to: new Date(2023, 0, 1) },
  ],
  getExperienceDuration: () => "1 yr",
  getTotalExperience: () => ({ decimal: 4.5 }),
  personalInfo: [{ title: "City", value: "Chennai" }],
  skillTags: ["React", "Node"],
}));

const writeText = jest.fn();

const click = async (text: string) => {
  await act(async () => {
    fireEvent.click(screen.getByText(text));
  });
};

describe("HumanResource", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders the profile, experience and education", () => {
    render(<HumanResource />);

    expect(screen.getByText("Vijayathiraj S")).toBeInTheDocument();
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("Jan 2022 - Jan 2023")).toBeInTheDocument();
    expect(screen.getByText("BSc Maths")).toBeInTheDocument();
    expect(screen.getByText("7.29 CGPA")).toBeInTheDocument();
  });

  it.each([
    ["Vijayathiraj S", "Vijayathiraj S"],
    ["vijayathiraj99@gmail.com", "vijayathiraj99@gmail.com"],
    ["React", "React"],
    ["4.5 Years", "4.5 Years"],
    ["Chennai", "Chennai"],
    ["1 yr", "1 yr"],
    ["8870762077", "8870762077"],
    ["Acme", "Acme"],
    ["Jan 2022 - Jan 2023", "Jan 2022 - Jan 2023"],
    ["BSc Maths", "BSc Maths"],
    ["2020", "2020"],
    ["7.29 CGPA", "7.29 CGPA"],
  ])("copies %s to the clipboard", async (label, value) => {
    render(<HumanResource />);

    await click(label);

    expect(writeText).toHaveBeenCalledWith(value);
    expect(screen.getByText(/^Copied!?$/)).toBeInTheDocument();
  });

  it("shows feedback for one second", async () => {
    render(<HumanResource />);

    await click("Chennai");
    expect(screen.getByText("Copied!")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(screen.getByText("Chennai")).toBeInTheDocument();
  });

  it("ignores clicks while feedback is showing", async () => {
    render(<HumanResource />);

    await click("Chennai");
    await click("React");

    expect(writeText).toHaveBeenCalledTimes(1);
  });

  it("logs an error when copying fails", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});
    writeText.mockRejectedValue(new Error("denied"));
    render(<HumanResource />);

    await click("Chennai");

    expect(error).toHaveBeenCalledWith("Failed to copy text: ", expect.any(Error));
    expect(screen.queryByText("Copied!")).not.toBeInTheDocument();
    error.mockRestore();
  });

  // Known bug: clicking the role copies the company name.
  // Change `it.failing` to `it` once the component is fixed.
  it.failing("copies the role when the role is clicked", async () => {
    render(<HumanResource />);

    await click("Developer");

    expect(writeText).toHaveBeenCalledWith("Developer");
  });
});
