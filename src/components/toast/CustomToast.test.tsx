
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { CustomToast } from "@/components/toast/CustomToast";
import { toast } from "react-toastify";

jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => (
      <div {...props}>{children}</div>
    ),
  },
}));

jest.mock("react-toastify", () => ({
  toast: {
    clearWaitingQueue: jest.fn(),
  },
}));

describe("CustomToast Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render success toast", () => {
    render(
      <CustomToast type="success" title="Success" />
    );

    expect(screen.getByText("Success"))
      .toBeInTheDocument();
  });

  it("should render error toast", () => {
    render(
      <CustomToast type="error" title="Error occurred" />
    );

    expect(screen.getByText("Error occurred"))
      .toBeInTheDocument();
  });

  it("should render success icon for success type", () => {
    const { container } = render(
      <CustomToast type="success" title="Success" />
    );

    expect(container.querySelector("svg"))
      .toBeInTheDocument();

    expect(container.querySelector("path"))
      .toHaveAttribute("d", "M4.5 12.75l6 6 9-13.5");
  });

  it("should render error icon for error type", () => {
    const { container } = render(
      <CustomToast type="error" title="Error" />
    );

    expect(container.querySelector("path"))
      .toHaveAttribute(
        "d",
        "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
      );
  });

  it("should render description when provided", () => {
    render(
      <CustomToast
        type="success"
        title="Success"
        description="Your changes were saved."
      />
    );

    expect(
      screen.getByText("Your changes were saved.")
    ).toBeInTheDocument();
  });

  it("should not render description when not provided", () => {
    render(
      <CustomToast type="success" title="Success" />
    );

    expect(
      screen.queryByText("Your changes were saved.")
    ).not.toBeInTheDocument();
  });

  it("should render close button", () => {
    render(
      <CustomToast type="success" title="Success" />
    );

    expect(
      screen.getByRole("button")
    ).toBeInTheDocument();
  });

  it("should clear waiting toast queue when close button is clicked", () => {
    render(
      <CustomToast type="success" title="Success" />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(toast.clearWaitingQueue)
      .toHaveBeenCalledTimes(1);
  });

  it("should apply error styling for error toast", () => {
    const { container } = render(
      <CustomToast type="error" title="Error" />
    );

    expect(container.querySelector(".bg-red-100"))
      .toBeInTheDocument();
  });

  it("should apply success styling for success toast", () => {
    const { container } = render(
      <CustomToast type="success" title="Success" />
    );

    expect(container.querySelector(".bg-green-100"))
      .toBeInTheDocument();
  });
});
