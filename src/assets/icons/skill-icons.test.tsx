
import React from "react";
import { render, screen } from "@testing-library/react";
import {
  ViWindowsIcon,
  ViAWSIcon,
} from "./skill-icons";

describe("Skill Icons", () => {
  describe("ViWindowsIcon", () => {
    it("should render the Windows SVG icon", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("should have the correct SVG viewBox", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute("viewBox", "0 0 1920 1920");
    });

    it("should have the correct SVG namespace", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute(
          "xmlns",
          "http://www.w3.org/2000/svg"
        );
    });

    it("should use currentColor as the default fill", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute("fill", "currentColor");
    });

    it("should render SVG icon carrier groups", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(
        container.querySelector("#SVGRepo_bgCarrier")
      ).toBeInTheDocument();

      expect(
        container.querySelector("#SVGRepo_tracerCarrier")
      ).toBeInTheDocument();

      expect(
        container.querySelector("#SVGRepo_iconCarrier")
      ).toBeInTheDocument();
    });

    it("should render the Windows icon path", () => {
      const { container } = render(<ViWindowsIcon />);

      expect(
        container.querySelector("path")
      ).toBeInTheDocument();
    });

    it("should accept custom className props", () => {
      const { container } = render(
        <ViWindowsIcon className="windows-icon" />
      );

      expect(container.querySelector("svg"))
        .toHaveClass("windows-icon");
    });

    it("should accept custom width and height props", () => {
      const { container } = render(
        <ViWindowsIcon width="48" height="48" />
      );

      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("width", "48");
      expect(svg).toHaveAttribute("height", "48");
    });

    it("should accept custom fill props", () => {
      const { container } = render(
        <ViWindowsIcon fill="blue" />
      );

      expect(container.querySelector("svg"))
        .toHaveAttribute("fill", "blue");
    });

    it("should render accessible title when aria-label is provided", () => {
      render(
        <ViWindowsIcon aria-label="Windows Icon" role="img" />
      );

      expect(
        screen.getByRole("img", { name: "Windows Icon" })
      ).toBeInTheDocument();
    });
  });

  describe("ViAWSIcon", () => {
    it("should render the AWS SVG icon", () => {
      const { container } = render(<ViAWSIcon />);

      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("should have the correct SVG viewBox", () => {
      const { container } = render(<ViAWSIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute("viewBox", "0 0 48 48");
    });

    it("should have the correct SVG namespace", () => {
      const { container } = render(<ViAWSIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute(
          "xmlns",
          "http://www.w3.org/2000/svg"
        );
    });

    it("should use currentColor as the default fill", () => {
      const { container } = render(<ViAWSIcon />);

      expect(container.querySelector("svg"))
        .toHaveAttribute("fill", "currentColor");
    });

    it("should render AWS title", () => {
      const { container } = render(<ViAWSIcon />);

      // getByTitle misses a <title> nested inside <g>.
      expect(container.querySelector("title")).toHaveTextContent("aws");
    });

    it("should render SVG icon carrier groups", () => {
      const { container } = render(<ViAWSIcon />);

      expect(
        container.querySelector("#SVGRepo_bgCarrier")
      ).toBeInTheDocument();

      expect(
        container.querySelector("#SVGRepo_tracerCarrier")
      ).toBeInTheDocument();

      expect(
        container.querySelector("#SVGRepo_iconCarrier")
      ).toBeInTheDocument();
    });

    it("should render AWS icon paths", () => {
      const { container } = render(<ViAWSIcon />);

      const paths = container.querySelectorAll("path");

      expect(paths.length).toBeGreaterThan(0);
    });

    it("should accept custom className props", () => {
      const { container } = render(
        <ViAWSIcon className="aws-icon" />
      );

      expect(container.querySelector("svg"))
        .toHaveClass("aws-icon");
    });

    it("should accept custom width and height props", () => {
      const { container } = render(
        <ViAWSIcon width="48" height="48" />
      );

      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("width", "48");
      expect(svg).toHaveAttribute("height", "48");
    });

    it("should accept custom fill props", () => {
      const { container } = render(
        <ViAWSIcon fill="orange" />
      );

      expect(container.querySelector("svg"))
        .toHaveAttribute("fill", "orange");
    });

    it("should render accessible title when aria-label is provided", () => {
      render(
        <ViAWSIcon aria-label="AWS Icon" role="img" />
      );

      expect(
        screen.getByRole("img", { name: "AWS Icon" })
      ).toBeInTheDocument();
    });
  });
});
