import { render, screen } from "@testing-library/react";
import Home from "./page";

jest.mock("@/layout/home/HomeLayout", () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="home-layout">{children}</div>,
}));

jest.mock("@/sections/home/Mainpage", () => ({
  __esModule: true,
  default: () => <div data-testid="main-page" />,
}));

describe("Home page", () => {
  it("renders Mainpage inside HomeLayout", () => {
    render(<Home />);

    expect(screen.getByTestId("home-layout"))
      .toContainElement(screen.getByTestId("main-page"));
  });
});
