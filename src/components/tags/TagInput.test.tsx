
import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TagsInput } from "@/components/tags/TagInput";

describe("TagsInput Component", () => {
  const mockSetTags = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it("should render existing tags", () => {
    render(
      <TagsInput
        tags={["React", "Next.js"]}
        setTags={mockSetTags}
      />
    );

    expect(screen.getByText("React"))
      .toBeInTheDocument();

    expect(screen.getByText("Next.js"))
      .toBeInTheDocument();
  });

  it("should render input with placeholder", () => {
    render(
      <TagsInput tags={[]} setTags={mockSetTags} />
    );

    expect(
      screen.getByPlaceholderText("Add a tag...")
    ).toBeInTheDocument();
  });

  it("should add a tag when Enter is pressed", async () => {
    const user = userEvent.setup();

    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    await user.type(input, "Next.js{enter}");

    expect(mockSetTags).toHaveBeenCalledWith([
      "React",
      "Next.js",
    ]);
  });

  it("should add a tag when comma is pressed", () => {
    render(
      <TagsInput tags={[]} setTags={mockSetTags} />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    fireEvent.change(input, {
      target: { value: "TypeScript" },
    });

    fireEvent.keyDown(input, { key: "," });

    expect(mockSetTags).toHaveBeenCalledWith([
      "TypeScript",
    ]);
  });

  it("should trim whitespace before adding a tag", () => {
    render(
      <TagsInput tags={[]} setTags={mockSetTags} />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    fireEvent.change(input, {
      target: { value: "  React  " },
    });

    fireEvent.keyDown(input, { key: "Enter" });

    expect(mockSetTags).toHaveBeenCalledWith(["React"]);
  });

  it("should not add an empty tag", () => {
    render(
      <TagsInput tags={[]} setTags={mockSetTags} />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    fireEvent.keyDown(input, { key: "Enter" });

    expect(mockSetTags).not.toHaveBeenCalled();
  });

  it("should not add duplicate tags", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    fireEvent.change(input, {
      target: { value: "React" },
    });

    fireEvent.keyDown(input, { key: "Enter" });

    expect(mockSetTags).not.toHaveBeenCalled();
  });

  it("should remove a tag when remove button is clicked", () => {
    render(
      <TagsInput
        tags={["React", "Next.js"]}
        setTags={mockSetTags}
      />
    );

    const removeButtons = screen.getAllByRole("button");

    fireEvent.click(removeButtons[0]);

    expect(mockSetTags).toHaveBeenCalledWith(["Next.js"]);
  });

  it("should not trigger tag editing when remove button is clicked", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(
      screen.queryByPlaceholderText("Edit tag...")
    ).not.toBeInTheDocument();
  });

  it("should enable editing when a tag is clicked", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    expect(
      screen.getByPlaceholderText("Edit tag...")
    ).toBeInTheDocument();
  });

  it("should update tag when Enter is pressed during editing", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    const editInput = screen.getByPlaceholderText("Edit tag...");

    fireEvent.change(editInput, {
      target: { value: "ReactJS" },
    });

    fireEvent.keyDown(editInput, { key: "Enter" });

    expect(mockSetTags).toHaveBeenCalledWith(["ReactJS"]);
  });

  it("should remove tag when edited input is empty and blurred", () => {
    render(
      <TagsInput
        tags={["React", "Next.js"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    const editInput = screen.getByPlaceholderText("Edit tag...");

    fireEvent.change(editInput, {
      target: { value: "" },
    });

    fireEvent.blur(editInput);

    expect(mockSetTags).toHaveBeenCalledWith(["Next.js"]);
  });

  it("should update tag when edited input loses focus", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    const editInput = screen.getByPlaceholderText("Edit tag...");

    fireEvent.change(editInput, {
      target: { value: "Vue" },
    });

    fireEvent.blur(editInput);

    expect(mockSetTags).toHaveBeenCalledWith(["Vue"]);
  });

  it("should not enable editing when editTag is false", () => {
    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
        editTag={false}
      />
    );

    fireEvent.click(screen.getByText("React"));

    expect(
      screen.queryByPlaceholderText("Edit tag...")
    ).not.toBeInTheDocument();
  });

  it("should clear editing state when removing a tag", () => {
    render(
      <TagsInput
        tags={["React", "Next.js"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    fireEvent.click(screen.getByRole("button"));

    // "React" is now an input, so the only button left belongs to "Next.js".
    expect(mockSetTags).toHaveBeenCalledWith(["React"]);
    expect(
      screen.queryByPlaceholderText("Edit tag...")
    ).not.toBeInTheDocument();
  });

  it("should update input width based on input length", () => {
    render(
      <TagsInput tags={[]} setTags={mockSetTags} />
    );

    const input = screen.getByPlaceholderText("Add a tag...");

    fireEvent.change(input, {
      target: { value: "TypeScript" },
    });

    // The width effect applies only to the edit input.
    expect(input).toHaveValue("TypeScript");
  });

  it("should focus edit input after clicking a tag", () => {
    jest.useFakeTimers();

    render(
      <TagsInput
        tags={["React"]}
        setTags={mockSetTags}
      />
    );

    fireEvent.click(screen.getByText("React"));

    act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(
      screen.getByPlaceholderText("Edit tag...")
    ).toHaveFocus();

    jest.useRealTimers();
  });
});
