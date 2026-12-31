
import { render, screen } from "@testing-library/react";
import Portal from "./Portal";

describe("Portal Component", () => {
  it("should render children inside document.body", () => {
    render(
      <Portal>
        <div data-testid="portal-content">
          Portal Content
        </div>
      </Portal>
    );

    expect(screen.getByTestId("portal-content")).toBeInTheDocument();
    expect(document.body).toContainElement(
      screen.getByTestId("portal-content")
    );
  });

  it("should render the provided children", () => {
    render(
      <Portal>
        <h1>Test Portal</h1>
      </Portal>
    );

    expect(
      screen.getByRole("heading", { name: "Test Portal" })
    ).toBeInTheDocument();
  });

  it("should remove portal content when unmounted", () => {
    const { unmount } = render(
      <Portal>
        <div data-testid="portal-content">
          Portal Content
        </div>
      </Portal>
    );

    expect(screen.getByTestId("portal-content")).toBeInTheDocument();

    unmount();

    expect(
      screen.queryByTestId("portal-content")
    ).not.toBeInTheDocument();
  });
});
