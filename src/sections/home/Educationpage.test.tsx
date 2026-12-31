import { fireEvent, render, screen } from "@testing-library/react";
import Educationpage from "./Educationpage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/information", () => ({
  educationDetails: [
    { title: "Master", shortTitle: "MSC", tinyTitle: "M", date: "2023", position: "P1", description: "D1", imgSrc: "/m.webp" },
    { title: "Bachelor", shortTitle: "BSC", tinyTitle: "B", date: "2020", position: "P2", description: "D2", imgSrc: "/b.webp" },
  ],
}));

describe("Educationpage", () => {
  it("shows the first education entry by default", () => {
    render(<Educationpage />);

    expect(screen.getByRole("heading", { name: "Master" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Bachelor" })).not.toBeInTheDocument();
  });

  it("switches entry when a tab is clicked", () => {
    render(<Educationpage />);

    fireEvent.click(screen.getByText("BSC"));

    expect(screen.getByRole("heading", { name: "Bachelor" })).toBeInTheDocument();
    expect(screen.getByText("D2")).toBeInTheDocument();
  });

  it("links to the full education page", () => {
    render(<Educationpage />);

    expect(screen.getByRole("link", { name: "Education Know More Details" }))
      .toHaveAttribute("href", "/info/education");
  });
});
