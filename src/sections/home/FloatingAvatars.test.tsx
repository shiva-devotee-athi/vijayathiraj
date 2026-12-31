import { act, fireEvent, render, screen } from "@testing-library/react";
import FloatingAvatars from "./FloatingAvatars";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/information", () => ({
  hoppieImage: [{ chunk: [{ image: "/a.webp" }] }, { chunk: [{ image: "/b.webp" }] }],
}));

const avatars = () => screen.getAllByAltText("Hoppie");

describe("FloatingAvatars", () => {
  beforeEach(() => {
    // Run only one animation frame.
    jest.spyOn(window, "requestAnimationFrame").mockImplementation(() => 1);
  });

  afterEach(() => jest.restoreAllMocks());

  it("creates one positioned avatar per image", () => {
    render(<FloatingAvatars />);

    expect(avatars()).toHaveLength(2);
    expect(avatars()[0].style.transform).toContain("translate(");
  });

  it("raises an avatar while hovered", () => {
    render(<FloatingAvatars />);
    const image = avatars()[0];

    act(() => { image.dispatchEvent(new MouseEvent("mouseenter")); });
    expect(image.style.zIndex).toBe("50");

    act(() => { image.dispatchEvent(new MouseEvent("mouseleave")); });
    expect(image.style.zIndex).toBe("1");
  });

  it("opens the full view and closes it with the button", () => {
    render(<FloatingAvatars />);

    fireEvent.click(avatars()[0]);
    const full = screen.getByRole("img", { name: "Full view" });
    expect(full).toHaveAttribute("src", "/a.webp");
    fireEvent.click(full);
    expect(full).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("img", { name: "Full view" })).not.toBeInTheDocument();
  });

  it("closes the full view when the backdrop is clicked", () => {
    render(<FloatingAvatars />);

    fireEvent.click(avatars()[1]);
    fireEvent.click(screen.getByRole("img", { name: "Full view" }).parentElement!);

    expect(screen.queryByRole("img", { name: "Full view" })).not.toBeInTheDocument();
  });

  it("removes the avatars on unmount", () => {
    const { unmount } = render(<FloatingAvatars />);
    const box = avatars()[0].parentElement!;

    unmount();

    expect(box.querySelectorAll("img")).toHaveLength(0);
  });
});
