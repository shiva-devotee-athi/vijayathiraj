import { fireEvent, render, screen } from "@testing-library/react";
import Project from "./Project";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("./HeroInfo", () => ({
  __esModule: true,
  default: ({ title }: any) => <div>hero-{title}</div>,
}));
jest.mock("./StackingCard", () => ({
  __esModule: true,
  default: ({ type }: any) => <div>cards-{type}</div>,
}));

describe("Project", () => {
  it("shows professional projects by default", () => {
    render(<Project />);

    expect(screen.getByText("hero-Projects")).toBeInTheDocument();
    expect(screen.getByText("cards-Professional")).toBeInTheDocument();
    expect(screen.queryByText("cards-Personal")).not.toBeInTheDocument();
  });

  it("switches to personal projects", () => {
    render(<Project />);

    fireEvent.click(screen.getByText("Personal Project"));

    expect(screen.getByText("cards-Personal")).toBeInTheDocument();
  });
});
