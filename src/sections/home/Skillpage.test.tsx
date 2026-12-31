import { render, screen } from "@testing-library/react";
import SkillPage from "./Skillpage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/skills", () => ({
  myskills: [
    { title: "Frontend", description: "Builds UIs", skills: [{ title: "React", icon: "r" }] },
    { title: "Backend", description: "Builds APIs", skills: [{ title: "Node", icon: "n" }] },
  ],
}));

describe("SkillPage", () => {
  it("renders the heading and quote", () => {
    render(<SkillPage />);

    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getByText(/கற்றது கைமண் அளவு/)).toBeInTheDocument();
  });

  it("renders every skill group and its skills", () => {
    render(<SkillPage />);

    for (const name of ["Frontend", "Backend", "React", "Node"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(screen.getByText("Builds UIs.")).toBeInTheDocument();
  });
});
