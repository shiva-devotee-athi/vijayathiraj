
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Projectpage from "@/sections/projects/Projectpage";
import { projects } from "@/data/information";

const mockSlideToLoop = jest.fn();
const mockAutoplayStart = jest.fn();

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("@/hooks/useMediaQuery", () => ({
  useMediaQuery: () => false,
}));

jest.mock("next/link", () => {
  return ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  );
});

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} />
  ),
}));

jest.mock("framer-motion", () => {
  const React = require("react");

  return {
    motion: {
      h1: ({ children }: any) => <h1>{children}</h1>,
      h2: ({ children }: any) => <h2>{children}</h2>,
      p: ({ children }: any) => <p>{children}</p>,
      div: ({ children }: any) => <div>{children}</div>,
      svg: ({ children }: any) => <svg>{children}</svg>,
    },
  };
});

jest.mock("swiper/react", () => ({
  Swiper: ({ children, onSwiper, onBreakpoint }: any) => {
    React.useEffect(() => {
      onSwiper?.({
        slideToLoop: mockSlideToLoop,
        autoplay: {
          start: mockAutoplayStart,
        },
        params: {
          slidesPerView: 3,
        },
      });

      onBreakpoint?.({
        params: {
          slidesPerView: 3,
        },
      });
    }, []); // Run once: new callbacks on every render would otherwise loop forever.

    return <div data-testid="swiper">{children}</div>;
  },

  SwiperSlide: ({ children }: any) => (
    <div data-testid="swiper-slide">{children}</div>
  ),
}));

jest.mock("swiper/modules", () => ({
  Autoplay: {},
  Pagination: {},
}));

jest.mock("react-icons/fa", () => ({
  FaGithub: () => <span data-testid="github-icon" />,
}));

jest.mock("react-icons/fa6", () => ({
  FaBuilding: () => <span data-testid="building-icon" />,
}));

describe("Projectpage Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders project section", () => {
    render(<Projectpage />);

    expect(
      document.querySelector("#projects")
    ).toBeInTheDocument();
  });

  test("renders section heading", () => {
    render(<Projectpage />);

    expect(screen.getByText("Dev")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
  });

  test("renders project description", () => {
    render(<Projectpage />);

    expect(
      screen.getByText(/A curated selection of my recent professional/)
    ).toBeInTheDocument();
  });

  test("renders only professional projects", () => {
    render(<Projectpage />);

    const professionalProjects = projects
      .filter((item) => item.type === "Professional")
      .slice(0, 6);

    expect(
      screen.getAllByTestId("swiper-slide")
    ).toHaveLength(professionalProjects.length);

    professionalProjects.forEach((project) => {
      expect(
        screen.getByAltText(project.title)
      ).toBeInTheDocument();
    });
  });

  test("renders professional project labels", () => {
    render(<Projectpage />);

    expect(
      screen.getAllByText("Professional").length
    ).toBeGreaterThan(0);
  });

  test("renders building icons for professional projects", () => {
    render(<Projectpage />);

    expect(
      screen.getAllByTestId("building-icon").length
    ).toBeGreaterThan(0);
  });

  test("renders Swiper component", () => {
    render(<Projectpage />);

    expect(screen.getByTestId("swiper")).toBeInTheDocument();
  });

  test("renders Know More navigation link", () => {
    render(<Projectpage />);

    // aria-label replaces the visible "Know More" text as the accessible name.
    const link = screen.getByRole("link", {
      name: "Info Projects",
    });

    expect(link).toHaveTextContent("Know More");
    expect(link).toHaveAttribute("href", "/info/projects");
    expect(link).toHaveAttribute("target", "_blank");
  });

  test("renders pagination bullets on desktop", () => {
    render(<Projectpage />);

    const professionalProjects = projects
      .filter((item) => item.type === "Professional")
      .slice(0, 6);

    const expectedBullets = Math.ceil(
      professionalProjects.length / 3
    );

    const bullets = document.querySelectorAll(
      ".flex.flex-col.items-center"
    );

    expect(bullets).toHaveLength(expectedBullets);
  });

  test("clicking pagination bullet changes Swiper slide", () => {
    render(<Projectpage />);

    const bullets = document.querySelectorAll(
      ".flex.flex-col.items-center"
    );

    if (bullets.length > 1) {
      fireEvent.click(bullets[1]);

      expect(mockSlideToLoop).toHaveBeenCalledWith(
        3,
        600,
        true
      );

      expect(mockAutoplayStart).toHaveBeenCalled();
    }
  });
});
