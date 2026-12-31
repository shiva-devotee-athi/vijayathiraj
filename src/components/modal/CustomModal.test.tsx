
import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";

import CustomModal from "./CustomModal";

describe("CustomModal Component", () => {
  const closeModalMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    document.body.style.overflow = "";
  });

  afterEach(() => {
    cleanup();
    document.body.style.overflow = "";
  });

  it("should render modal when isOpen is true", () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <h2>Test Modal</h2>
      </CustomModal>
    );

    // Portal mounts during render, so there is nothing to wait for.
    expect(
      screen.getByRole("heading", {
        name: "Test Modal",
      })
    ).toBeInTheDocument();
  });

  it("should not render modal when isOpen is false", () => {
    render(
      <CustomModal
        isOpen={false}
        closeModal={closeModalMock}
      >
        <h2>Test Modal</h2>
      </CustomModal>
    );

    expect(
      screen.queryByRole("heading", {
        name: "Test Modal",
      })
    ).not.toBeInTheDocument();
  });

  it("should render children correctly", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <p>Modal Content</p>
        <button>Submit</button>
      </CustomModal>
    );

    expect(
      await screen.findByText("Modal Content")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Submit" })
    ).toBeInTheDocument();
  });

  it("should call closeModal when close button is clicked", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <p>Modal Content</p>
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    const buttons = screen.getAllByRole("button");

    fireEvent.click(buttons[0]);

    expect(closeModalMock).toHaveBeenCalledTimes(1);
  });

  it("should call closeModal when Escape key is pressed", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <p>Modal Content</p>
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    fireEvent.keyDown(document, {
      key: "Escape",
      code: "Escape",
    });

    expect(closeModalMock).toHaveBeenCalledTimes(1);
  });

  it("should call closeModal when clicking outside the modal", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <p>Modal Content</p>
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    fireEvent.mouseDown(document.body);

    expect(closeModalMock).toHaveBeenCalledTimes(1);
  });

  it("should not close modal when clicking inside the modal", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        <p>Modal Content</p>
      </CustomModal>
    );

    const content = await screen.findByText("Modal Content");

    fireEvent.mouseDown(content);

    expect(closeModalMock).not.toHaveBeenCalled();
  });

  it("should apply default medium size class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    const modal = baseElement.querySelector(".max-w-md");

    expect(modal).toBeInTheDocument();
  });

  it("should apply small size class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        size="sm"
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(
      baseElement.querySelector(".max-w-sm")
    ).toBeInTheDocument();
  });

  it("should apply large size class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        size="lg"
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(
      baseElement.querySelector(".max-w-lg")
    ).toBeInTheDocument();
  });

  it("should apply full size class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        size="full"
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    const modal = baseElement.querySelector(".w-full.h-full");

    expect(modal).toBeInTheDocument();
  });

  it("should apply top position class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        position="top"
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(
      baseElement.querySelector(".justify-start.mt-10")
    ).toBeInTheDocument();
  });

  it("should apply center position class by default", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(
      baseElement.querySelector(".p-4.justify-center")
    ).toBeInTheDocument();
  });

  it("should apply bottom position class", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        position="bottom"
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(
      baseElement.querySelector(".justify-end.mb-10")
    ).toBeInTheDocument();
  });

  it("should apply maxHeight when scrollable is true", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        maxHeight="500px"
        scrollable={true}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    // The overlay also has overflow-y-auto, so target the content wrapper.
    const scrollContainer = baseElement.querySelector(
      ".bg-white.rounded-lg > .overflow-y-auto"
    );

    expect(scrollContainer).toBeInTheDocument();

    expect(scrollContainer).toHaveStyle({
      maxHeight: "calc(500px - 2rem)",
    });
  });

  it("should disable scrolling when scrollable is false", async () => {
    const { baseElement } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
        scrollable={false}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    const panel = baseElement.querySelector(".bg-white.rounded-lg");

    expect(panel).toBeInTheDocument();
    expect(panel!.querySelector("div.overflow-y-auto")).toBeNull();
  });

  it("should lock body scrolling when modal opens", async () => {
    render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    await waitFor(() => {
      expect(document.body.style.overflow).toBe("hidden");
    });
  });

  it("should restore body scrolling when modal unmounts", async () => {
    const { unmount } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("");
  });

  it("should restore body scrolling when modal closes", async () => {
    const { rerender } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    expect(document.body.style.overflow).toBe("hidden");

    rerender(
      <CustomModal
        isOpen={false}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await waitFor(() => {
      expect(document.body.style.overflow).toBe("");
    });
  });

  it("should remove keyboard and mouse event listeners when closed", async () => {
    const removeEventListenerSpy = jest.spyOn(
      document,
      "removeEventListener"
    );

    const { unmount } = render(
      <CustomModal
        isOpen={true}
        closeModal={closeModalMock}
      >
        Modal Content
      </CustomModal>
    );

    await screen.findByText("Modal Content");

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      "mousedown",
      expect.any(Function)
    );

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      "keydown",
      expect.any(Function)
    );

    removeEventListenerSpy.mockRestore();
  });
});
