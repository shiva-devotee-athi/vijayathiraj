
import React from "react";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import ChatInput from "./ChatInput";

jest.mock("react-icons/io5", () => ({
  IoSend: () => (
    <svg data-testid="send-icon" />
  ),
}));

jest.mock("react-icons/lu", () => ({
  LuPaperclip: () => (
    <svg data-testid="attachment-icon" />
  ),
}));

describe("ChatInput Component", () => {
  it("should render chat input component", () => {
    render(<ChatInput />);

    expect(
      screen.getByPlaceholderText(
        "Type your message here"
      )
    ).toBeInTheDocument();
  });

  it("should render input field with correct placeholder", () => {
    render(<ChatInput />);

    expect(
      screen.getByPlaceholderText(
        "Type your message here"
      )
    ).toBeInTheDocument();
  });

  it("should render text input", () => {
    render(<ChatInput />);

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    expect(input).toHaveAttribute("type", "text");
  });

  it("should allow users to type a message", () => {
    render(<ChatInput />);

    const input = screen.getByPlaceholderText(
      "Type your message here"
    ) as HTMLInputElement;

    fireEvent.change(input, {
      target: {
        value: "Hello Bot",
      },
    });

    expect(input.value).toBe("Hello Bot");
  });

  it("should disable autocomplete", () => {
    render(<ChatInput />);

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    expect(input).toHaveAttribute(
      "autoComplete",
      "off"
    );
  });

  it("should enable spellcheck", () => {
    render(<ChatInput />);

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    expect(input).toHaveAttribute(
      "spellCheck",
      "true"
    );
  });

  it("should render attachment icon", () => {
    render(<ChatInput />);

    expect(
      screen.getByTestId("attachment-icon")
    ).toBeInTheDocument();
  });

  it("should render send icon", () => {
    render(<ChatInput />);

    expect(
      screen.getByTestId("send-icon")
    ).toBeInTheDocument();
  });

  it("should render form element", () => {
    const { container } = render(<ChatInput />);

    expect(
      container.querySelector("form")
    ).toBeInTheDocument();
  });

  it("should render input inside form", () => {
    const { container } = render(<ChatInput />);

    const form = container.querySelector("form");
    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    expect(form).toContainElement(input);
  });

  it("should have empty input initially", () => {
    render(<ChatInput />);

    const input = screen.getByPlaceholderText(
      "Type your message here"
    ) as HTMLInputElement;

    expect(input.value).toBe("");
  });
});
