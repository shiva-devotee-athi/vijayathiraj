import { fireEvent, render, screen } from "@testing-library/react";
import Education from "./Education";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("./HeroInfo", () => ({ __esModule: true, default: () => <div /> }));
jest.mock("@/data/information", () => ({
  educationDetails: [
    { title: "Master of Science", date: "2023", position: "Student", description: "Studied MSC" },
  ],
  educationInstidutionGallery: [
    { id: 1, category: "MSC", src: "/msc.webp" },
    { id: 2, category: "BSC", src: "/bsc.webp" },
  ],
}));

const gallery = (container: HTMLElement) => container.querySelectorAll('img[alt=""]');

describe("Education", () => {
  it("renders the timeline and academic scores", () => {
    render(<Education />);

    expect(screen.getByRole("heading", { name: "Master of Science" })).toBeInTheDocument();
    expect(screen.getByText("Studied MSC")).toBeInTheDocument();
    expect(screen.getByText("7.29")).toBeInTheDocument();
  });

  it("filters the gallery by tab", () => {
    const { container } = render(<Education />);
    expect(gallery(container)).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "MSC" }));
    expect(gallery(container)).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Class XII" }));
    expect(gallery(container)).toHaveLength(0);
  });

  it("opens an image and closes it with the button", () => {
    const { container } = render(<Education />);

    fireEvent.click(gallery(container)[0]);
    const modal = screen.getByRole("img", { name: "modal" });
    fireEvent.click(modal);
    expect(modal).toBeInTheDocument();

    fireEvent.click(modal.previousElementSibling!);
    expect(screen.queryByRole("img", { name: "modal" })).not.toBeInTheDocument();
  });

  it("closes the image when the backdrop is clicked", () => {
    const { container } = render(<Education />);

    fireEvent.click(gallery(container)[0]);
    fireEvent.click(screen.getByRole("img", { name: "modal" }).parentElement!.parentElement!);

    expect(screen.queryByRole("img", { name: "modal" })).not.toBeInTheDocument();
  });
});
