
import { render, screen, fireEvent } from "@testing-library/react";
import { MenuToggle } from "./MenuToggle";

describe("MenuToggle Component", () => {
  it("should render hamburger menu", () => {
    render(<MenuToggle toggle={jest.fn()} />);

    expect(
      screen.getByLabelText("Menu Toggle")
    ).toBeInTheDocument();
  });

  it("should render checkbox input", () => {
    render(<MenuToggle toggle={jest.fn()} />);

    expect(
      screen.getByRole("checkbox", { name: "Menu Toggle" })
    ).toBeInTheDocument();
  });

  it("should call toggle function when clicked", () => {
    const toggleMock = jest.fn();

    render(<MenuToggle toggle={toggleMock} />);

    fireEvent.click(screen.getByLabelText("Menu Toggle"));

    expect(toggleMock).toHaveBeenCalledTimes(1);
  });

  it("should change checkbox state when clicked", () => {
    render(<MenuToggle toggle={jest.fn()} />);

    const checkbox = screen.getByRole("checkbox");

    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("should render hamburger SVG", () => {
    const { container } = render(
      <MenuToggle toggle={jest.fn()} />
    );

    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
