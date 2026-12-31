
import React from "react";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";

jest.mock("framer-motion", () => {
  const React = require("react");

  const MotionComponent = ({ children, ...props }: any) => {
    const {
      initial,
      animate,
      transition,
      exit,
      ...rest
    } = props;

    return <div {...rest}>{children}</div>;
  };

  return {
    motion: {
      div: MotionComponent,
      span: MotionComponent,
      h2: MotionComponent,
      p: MotionComponent,
    },
  };
});

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => (
    <a {...props}>{children}</a>
  ),
}));

describe("NotFound Page", () => {
  it("should render the 404 page", () => {
    render(<NotFound />);

    expect(screen.getByText("Please go back"))
      .toBeInTheDocument();
  });

  it("should display the error message", () => {
    render(<NotFound />);

    expect(
      screen.getByText(/Wake up to reality/)
    ).toBeInTheDocument();
  });

  it("should display the 404 image", () => {
    render(<NotFound />);

    expect(screen.getByAltText("404"))
      .toBeInTheDocument();
  });

  it("should render the home return button", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", {
        name: /home return/i,
      })
    ).toBeInTheDocument();
  });

  it("should navigate to the home page", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", {
        name: /home return/i,
      })
    ).toHaveAttribute("href", "/");
  });

  it("should render both 4 digits", () => {
    render(<NotFound />);

    expect(screen.getAllByText("4")).toHaveLength(2);
  });
});
