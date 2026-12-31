
import { render, screen } from "@testing-library/react";
import { Navigation } from "./Navigation";
import { headerLinks } from "@/data/navigation";

jest.mock("./MenuItem", () => ({
  MenuItem: ({ title, href }: { title: string; href: string }) => (
    <li data-testid="menu-item">
      <span>{title}</span>
      <span>{href}</span>
    </li>
  ),
}));

describe("Navigation Component", () => {
  it("should render navigation list", () => {
    render(<Navigation />);

    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("should render all header links", () => {
    render(<Navigation />);

    expect(screen.getAllByTestId("menu-item")).toHaveLength(
      headerLinks.length
    );
  });

  it("should render correct navigation titles", () => {
    render(<Navigation />);

    headerLinks.forEach((item) => {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    });
  });

  it("should render correct navigation href values", () => {
    render(<Navigation />);

    headerLinks.forEach((item) => {
      expect(screen.getByText(item.href)).toBeInTheDocument();
    });
  });
});
