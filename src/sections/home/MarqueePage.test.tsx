import { render, screen } from "@testing-library/react";
import MarqueePage from "./MarqueePage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("react-fast-marquee", () => ({
  __esModule: true,
  default: ({ children, direction }: any) => <div data-testid={`marquee-${direction}`}>{children}</div>,
}));
jest.mock("@/data/information", () => ({ marqueeHeadlines: ["React", "Node"] }));

describe("MarqueePage", () => {
  it("renders two marquees in opposite directions", () => {
    render(<MarqueePage />);

    expect(screen.getByTestId("marquee-right")).toHaveTextContent("React • Node •");
    expect(screen.getByTestId("marquee-left")).toHaveTextContent("React • Node •");
  });
});
