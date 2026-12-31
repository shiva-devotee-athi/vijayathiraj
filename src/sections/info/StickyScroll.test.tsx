import { act, render, screen } from "@testing-library/react";
import { StickyScroll } from "./StickyScroll";

let mockOnScroll: (value: number) => void;

jest.mock("motion/react", () => ({
  ...require("@/test-utils/motionMock"),
  useMotionValueEvent: (_value: any, _event: string, callback: any) => {
    mockOnScroll = callback;
  },
}));

const content = [
  { title: "First", description: "First text", content: <span>Panel A</span> },
  { title: "Second", description: "Second text", content: <span>Panel B</span> },
];

describe("StickyScroll", () => {
  it("renders every item and the first panel", () => {
    render(<StickyScroll content={content} />);

    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second text")).toBeInTheDocument();
    expect(screen.getByText("Panel A")).toBeInTheDocument();
  });

  it("changes the panel as the user scrolls", () => {
    render(<StickyScroll content={content} />);

    act(() => mockOnScroll(0.5));

    expect(screen.getByText("Panel B")).toBeInTheDocument();
    expect(screen.queryByText("Panel A")).not.toBeInTheDocument();
  });

  it("applies contentClassName to the panel", () => {
    render(<StickyScroll content={content} contentClassName="my-panel" />);

    expect(screen.getByText("Panel A").parentElement).toHaveClass("my-panel");
  });
});
