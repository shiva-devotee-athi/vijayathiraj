
import React from "react";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import {
  TabsProvider,
  TabsBtn,
  TabsContent,
  useTabs,
} from "@/components/tabs/Tabs";

// The shared mock drops animation props such as layoutId before they reach the DOM.
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Tabs Component", () => {
  const TabsExample = ({
    wobbly = true,
    hover = false,
  }: {
    wobbly?: boolean;
    hover?: boolean;
  }) => {
    return (
      <TabsProvider
        defaultValue="tab1"
        wobbly={wobbly}
        hover={hover}
      >
        <div>
          <TabsBtn value="tab1">Tab One</TabsBtn>
          <TabsBtn value="tab2">Tab Two</TabsBtn>
          <TabsBtn value="tab3">Tab Three</TabsBtn>

          <TabsContent value="tab1">
            Content One
          </TabsContent>

          <TabsContent value="tab2">
            Content Two
          </TabsContent>

          <TabsContent value="tab3">
            Content Three
          </TabsContent>
        </div>
      </TabsProvider>
    );
  };

  it("should render tabs", () => {
    render(<TabsExample />);

    expect(screen.getByText("Tab One"))
      .toBeInTheDocument();

    expect(screen.getByText("Tab Two"))
      .toBeInTheDocument();

    expect(screen.getByText("Tab Three"))
      .toBeInTheDocument();
  });

  it("should display default active tab content", () => {
    render(<TabsExample />);

    expect(screen.getByText("Content One"))
      .toBeInTheDocument();

    expect(screen.queryByText("Content Two"))
      .not.toBeInTheDocument();
  });

  it("should change active tab when clicked", () => {
    render(<TabsExample />);

    fireEvent.click(screen.getByText("Tab Two"));

    expect(screen.getByText("Content Two"))
      .toBeInTheDocument();

    expect(screen.queryByText("Content One"))
      .not.toBeInTheDocument();
  });

  it("should switch between multiple tabs", () => {
    render(<TabsExample />);

    fireEvent.click(screen.getByText("Tab Two"));

    expect(screen.getByText("Content Two"))
      .toBeInTheDocument();

    fireEvent.click(screen.getByText("Tab Three"));

    expect(screen.getByText("Content Three"))
      .toBeInTheDocument();

    expect(screen.queryByText("Content Two"))
      .not.toBeInTheDocument();
  });

  it("should render only the selected tab content", () => {
    render(<TabsExample />);

    expect(screen.getByText("Content One"))
      .toBeInTheDocument();

    expect(screen.queryByText("Content Two"))
      .not.toBeInTheDocument();

    expect(screen.queryByText("Content Three"))
      .not.toBeInTheDocument();
  });

  it("should render without wobbly animation", () => {
    const { container } = render(
      <TabsExample wobbly={false} />
    );

    expect(screen.getByText("Tab One"))
      .toBeInTheDocument();

    expect(
      container.querySelector(".tab-shadow")
    ).not.toBeInTheDocument();
  });

  it("should render with wobbly animation enabled", () => {
    const { container } = render(
      <TabsExample wobbly={true} />
    );

    expect(
      container.querySelector(".tab-shadow")
    ).toBeInTheDocument();
  });

  it("should change tab on mouse enter when hover is enabled", () => {
    render(<TabsExample hover={true} />);

    fireEvent.mouseEnter(screen.getByText("Tab Two"));

    expect(screen.getByText("Content Two"))
      .toBeInTheDocument();
  });

  it("should not change tab on mouse enter when hover is disabled", () => {
    render(<TabsExample hover={false} />);

    fireEvent.mouseEnter(screen.getByText("Tab Two"));

    expect(screen.getByText("Content One"))
      .toBeInTheDocument();
  });

  it("should change tab on focus when hover is enabled", () => {
    render(<TabsExample hover={true} />);

    fireEvent.focus(screen.getByText("Tab Two"));

    expect(screen.getByText("Content Two"))
      .toBeInTheDocument();
  });

  it("should preserve default active tab when clicking it", () => {
    render(<TabsExample />);

    fireEvent.click(screen.getByText("Tab One"));

    expect(screen.getByText("Content One"))
      .toBeInTheDocument();
  });
});

describe("useTabs Hook", () => {
  it("should throw error when used outside TabsProvider", () => {
    const TestComponent = () => {
      useTabs();
      return <div>Test</div>;
    };

    // React logs the expected render error to the console.
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => render(<TestComponent />))
      .toThrow("useTabs must be used within a TabsProvider");

    consoleError.mockRestore();
  });

  it("should provide default context values", () => {
    const TestComponent = () => {
      const {
        activeTab,
        defaultValue,
        wobbly,
        hover,
        prevIndex,
        tabsOrder,
      } = useTabs();

      return (
        <div>
          <span>{activeTab}</span>
          <span>{defaultValue}</span>
          <span>{String(wobbly)}</span>
          <span>{String(hover)}</span>
          <span>{prevIndex}</span>
          <span>{tabsOrder.length}</span>
        </div>
      );
    };

    render(
      <TabsProvider defaultValue="tab1">
        <TestComponent />
      </TabsProvider>
    );

    expect(screen.getAllByText("tab1")).toHaveLength(2);
    expect(screen.getByText("true")).toBeInTheDocument();
    expect(screen.getByText("false")).toBeInTheDocument();
    expect(screen.getAllByText("0")).toHaveLength(2);
  });
});
