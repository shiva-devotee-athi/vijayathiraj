import { render, screen } from "@testing-library/react";
import WorkExperiencepage from "./WorkExperiencepage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("../experience/Experience", () => ({
  __esModule: true,
  default: () => <div>experience-list</div>,
}));

describe("WorkExperiencepage", () => {
  it("renders the headings and experience list", () => {
    render(<WorkExperiencepage />);

    expect(screen.getByRole("heading", { name: "Work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByText("experience-list")).toBeInTheDocument();
  });
});
