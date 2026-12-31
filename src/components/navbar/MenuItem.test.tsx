
import { render, screen, fireEvent } from "@testing-library/react";
import { MenuItem } from "./MenuItem";

const mockUseTheme = jest.fn();
const mockT = jest.fn((key: string) => key);

jest.mock("@/context/ThemeContext", () => ({
  useTheme: () => mockUseTheme(),
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: mockT,
  }),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img {...props} />
  ),
}));

describe("MenuItem Component", () => {
  beforeEach(() => {
    mockUseTheme.mockReturnValue({ theme: "light" });
    jest.clearAllMocks();
  });

  it("should render the menu title", () => {
    render(<MenuItem title="Home" href="#home" />);

    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("should translate the menu title", () => {
    render(<MenuItem title="Home" href="#home" />);

    expect(mockT).toHaveBeenCalledWith("Home");
  });

  it("should render light theme image", () => {
    render(<MenuItem title="Home" href="#home" />);

    const image = screen.getByAltText("seal logo");

    expect(image).toHaveAttribute(
      "src",
      "/images/icons/naruto_seal.png"
    );
  });

  it("should render dark theme image", () => {
    mockUseTheme.mockReturnValue({ theme: "dark" });

    render(<MenuItem title="Home" href="#home" />);

    const image = screen.getByAltText("seal logo");

    expect(image).toHaveAttribute(
      "src",
      "/images/icons/naruto_seal_dark.png"
    );
  });

  it("should scroll to the target section when clicked", () => {
    const scrollIntoViewMock = jest.fn();

    const section = document.createElement("div");
    section.id = "home";

    section.scrollIntoView = scrollIntoViewMock;

    document.body.appendChild(section);

    render(<MenuItem title="Home" href="#home" />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "naruto-seal-pointer",
      })
    );

    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });

    section.remove();
  });

  it("should not throw when target section does not exist", () => {
    render(<MenuItem title="Home" href="#missing" />);

    expect(() => {
      fireEvent.click(
        screen.getByRole("button", {
          name: "naruto-seal-pointer",
        })
      );
    }).not.toThrow();
  });

  it("should prevent default click behavior", () => {
    render(<MenuItem title="Home" href="#home" />);

    const button = screen.getByRole("button", {
      name: "naruto-seal-pointer",
    });

    const event = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
    });

    button.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });
});
