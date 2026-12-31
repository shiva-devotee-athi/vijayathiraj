import { render, screen } from "@testing-library/react";
import Bookpage from "./Bookpage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("swiper/react", () => ({
  Swiper: ({ children }: any) => <div>{children}</div>,
  SwiperSlide: ({ children }: any) => <div>{children}</div>,
}));
jest.mock("swiper/modules", () => ({ Navigation: {}, A11y: {} }));
jest.mock("@/data/information", () => ({
  books: [
    { title: "Book One", author: "Author One", image: "/one.webp", status: "reading" },
    { title: "Book Two", author: "Author Two", image: "/two.webp", status: "completed" },
  ],
}));

describe("Bookpage", () => {
  it("renders each book with its author and cover", () => {
    render(<Bookpage />);

    expect(screen.getByRole("heading", { name: "Book One" })).toBeInTheDocument();
    expect(screen.getByText("Author Two")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Book Two" })).toBeInTheDocument();
  });

  it("shows the Reading badge only for the current book", () => {
    render(<Bookpage />);

    expect(screen.getAllByText("Reading")).toHaveLength(1);
  });

  it("renders the navigation buttons", () => {
    render(<Bookpage />);

    expect(screen.getByRole("button", { name: "Previous books" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next books" })).toBeInTheDocument();
  });
});
