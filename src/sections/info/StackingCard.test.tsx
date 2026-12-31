import { render, screen } from "@testing-library/react";
import StackCard, { NewStackingCards } from "./StackingCard";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("@/data/information", () => ({
  projects: [
    { title: "Work App", type: "Professional", src: "/work.webp", description: "<b>Bold work</b>", skills: ["React"] },
    { title: "Side App", type: "Personal", src: "/side.webp", description: "Fun", skills: null },
  ],
}));

describe("StackingCard", () => {
  it("renders only projects of the given type", () => {
    render(<StackCard type="Professional" />);

    expect(screen.getByRole("heading", { name: "Work App" })).toBeInTheDocument();
    expect(screen.queryByText("Side App")).not.toBeInTheDocument();
  });

  it("renders the description as HTML, with skills and image", () => {
    render(<StackCard type="Professional" />);

    expect(screen.getByText("Bold work").tagName).toBe("B");
    expect(screen.getByRole("listitem")).toHaveTextContent("React");
    expect(screen.getByRole("img", { name: "Work App" })).toBeInTheDocument();
  });

  it("handles a card without skills", () => {
    render(<NewStackingCards title="Side App" type="Personal" src="/side.webp" description="Fun" skills={null} />);

    expect(screen.getByRole("button", { name: "Personal" })).toBeInTheDocument();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });
});
