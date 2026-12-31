import { render, screen } from "@testing-library/react";
import Mainpage from "./Mainpage";

// Each child has its own tests, so only check composition and order.
// A function declaration, so it exists when the hoisted jest.mock calls run.
function mockSection(name: string) {
  return {
    __esModule: true,
    default: () => <div data-testid="section">{name}</div>,
  };
}

jest.mock("./NewHeroPage", () => mockSection("hero"));
jest.mock("./Aboutpage", () => mockSection("about"));
jest.mock("./MarqueePage", () => mockSection("marquee"));
jest.mock("./Educationpage", () => mockSection("education"));
jest.mock("./Skillpage", () => mockSection("skills"));
jest.mock("./WorkExperiencepage", () => mockSection("work"));
jest.mock("../projects/Projectpage", () => mockSection("projects"));
jest.mock("./Statisticpage", () => mockSection("statistics"));
jest.mock("./Bookpage", () => mockSection("books"));
jest.mock("./Hoppiespage", () => mockSection("hoppies"));
jest.mock("./Contactpage", () => mockSection("contact"));
jest.mock("@/components/chatbot/Chatbot", () => mockSection("chatbot"));

describe("Mainpage", () => {
  it("renders every section in order", () => {
    render(<Mainpage />);

    expect(screen.getAllByTestId("section").map((el) => el.textContent)).toEqual([
      "hero", "about", "marquee", "education", "skills", "work",
      "projects", "statistics", "books", "hoppies", "contact", "chatbot",
    ]);
  });
});
