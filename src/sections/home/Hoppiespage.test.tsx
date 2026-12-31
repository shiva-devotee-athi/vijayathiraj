import { render, screen } from "@testing-library/react";
import Hoppiespage from "./Hoppiespage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("./FloatingAvatars", () => ({
  __esModule: true,
  default: () => <div>floating-avatars</div>,
}));
jest.mock("@/data/information", () => ({ hoppieImage: [] }));

describe("Hoppiespage", () => {
  it("renders the headings and floating avatars", () => {
    render(<Hoppiespage />);

    expect(screen.getByRole("heading", { name: "Hoppies" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Happiness" })).toBeInTheDocument();
    expect(screen.getByText("floating-avatars")).toBeInTheDocument();
  });
});
