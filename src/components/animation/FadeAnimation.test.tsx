
import React from "react";
import { render, screen } from "@testing-library/react";
import {
  FadeInUp,
  FadeFromRight,
} from "./FadeAnimation";

jest.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      initial,
      whileInView,
      viewport,
      transition,
      variants,
      ...props
    }: any) => (
      <div
        data-testid="motion-div"
        data-initial={initial}
        data-while-in-view={whileInView}
        data-viewport={JSON.stringify(viewport)}
        data-transition={JSON.stringify(transition)}
        data-variants={JSON.stringify(variants)}
        {...props}
      >
        {children}
      </div>
    ),
  },
}));

describe("FadeAnimation Components", () => {
  describe("FadeInUp", () => {
    it("should render children correctly", () => {
      render(
        <FadeInUp>
          <p>Fade In Content</p>
        </FadeInUp>
      );

      expect(
        screen.getByText("Fade In Content")
      ).toBeInTheDocument();
    });

    it("should use hidden as initial animation state", () => {
      render(
        <FadeInUp>
          <p>Content</p>
        </FadeInUp>
      );

      expect(screen.getByTestId("motion-div"))
        .toHaveAttribute("data-initial", "hidden");
    });

    it("should animate when the component enters viewport", () => {
      render(
        <FadeInUp>
          <p>Content</p>
        </FadeInUp>
      );

      expect(screen.getByTestId("motion-div"))
        .toHaveAttribute("data-while-in-view", "visible");
    });

    it("should animate vertically with the correct variants", () => {
      render(
        <FadeInUp>
          <p>Content</p>
        </FadeInUp>
      );

      const variants = JSON.parse(
        screen.getByTestId("motion-div")
          .getAttribute("data-variants")!
      );

      expect(variants).toEqual({
        visible: {
          opacity: 1,
          translateY: 0,
        },
        hidden: {
          opacity: 0,
          translateY: 250,
        },
      });
    });

    it("should animate only once when entering viewport", () => {
      render(
        <FadeInUp>
          <p>Content</p>
        </FadeInUp>
      );

      const viewport = JSON.parse(
        screen.getByTestId("motion-div")
          .getAttribute("data-viewport")!
      );

      expect(viewport).toEqual({ once: true });
    });

    it("should have animation duration of 0.5 seconds", () => {
      render(
        <FadeInUp>
          <p>Content</p>
        </FadeInUp>
      );

      const transition = JSON.parse(
        screen.getByTestId("motion-div")
          .getAttribute("data-transition")!
      );

      expect(transition).toEqual({ duration: 0.5 });
    });
  });

  describe("FadeFromRight", () => {
    it("should render children correctly", () => {
      render(
        <FadeFromRight>
          <p>Fade From Right Content</p>
        </FadeFromRight>
      );

      expect(
        screen.getByText("Fade From Right Content")
      ).toBeInTheDocument();
    });

    it("should use hidden as initial animation state", () => {
      render(
        <FadeFromRight>
          <p>Content</p>
        </FadeFromRight>
      );

      expect(screen.getByTestId("motion-div"))
        .toHaveAttribute("data-initial", "hidden");
    });

    it("should animate when entering viewport", () => {
      render(
        <FadeFromRight>
          <p>Content</p>
        </FadeFromRight>
      );

      expect(screen.getByTestId("motion-div"))
        .toHaveAttribute("data-while-in-view", "visible");
    });

    it("should animate horizontally from the right", () => {
      render(
        <FadeFromRight>
          <p>Content</p>
        </FadeFromRight>
      );

      const variants = JSON.parse(
        screen.getByTestId("motion-div")
          .getAttribute("data-variants")!
      );

      expect(variants).toEqual({
        visible: {
          translateX: 0,
        },
        hidden: {
          translateX: 350,
        },
      });
    });

    it("should animate only once when entering viewport", () => {
      render(
        <FadeFromRight>
          <p>Content</p>
        </FadeFromRight>
      );

      const viewport = JSON.parse(
        screen.getByTestId("motion-div")
          .getAttribute("data-viewport")!
      );

      expect(viewport).toEqual({ once: true });
    });
  });
});
