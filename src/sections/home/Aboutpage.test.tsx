import { render, screen } from "@testing-library/react";
import Aboutpage from "./Aboutpage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/humanResource", () => ({
  getTotalExperience: () => ({ decimal: 4.5 }),
}));

describe("Aboutpage", () => {
  it("renders the heading and experience", () => {
    render(<Aboutpage />);

    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText(/Full Stack Developer with 4\.5 years/)).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("links to the CV and the recruiter hub", () => {
    render(<Aboutpage />);

    expect(screen.getByRole("link", { name: "Download CV" }))
      .toHaveAttribute("href", "/docs/vijayathiraj-resume.pdf");
    expect(screen.getByRole("link", { name: "For HRs Recruitement Process" }))
      .toHaveAttribute("href", "/info/human-resource");
  });
});
