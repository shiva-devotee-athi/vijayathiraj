import { render, screen } from "@testing-library/react";
import Samplepage, { FadeInWhenVisible } from "./Samplepage";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Samplepage", () => {
  it("renders children inside FadeInWhenVisible", () => {
    render(
      <FadeInWhenVisible>
        <span>child</span>
      </FadeInWhenVisible>,
    );

    expect(screen.getByText("child")).toBeInTheDocument();
  });

  it("renders the prompt and six boxes", () => {
    const { container } = render(<Samplepage />);

    expect(screen.getByText("Scroll down")).toBeInTheDocument();
    expect(container.querySelectorAll('div[style*="background: red"]')).toHaveLength(6);
  });
});
