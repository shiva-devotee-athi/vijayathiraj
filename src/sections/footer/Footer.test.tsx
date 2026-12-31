
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Footer from "./Footer";
import { footerLinks } from "@/data/navigation";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("@/data/navigation", () => ({
  footerLinks: [
    { href: "#home", title: "Home" },
    { href: "#about", title: "About" },
    { href: "#projects", title: "Projects" },
  ],
}));

jest.mock("react-icons/fa", () => ({
  FaFacebook: () => <span data-testid="facebook-icon" />,
  FaGithub: () => <span data-testid="github-icon" />,
  FaInstagram: () => <span data-testid="instagram-icon" />,
  FaLinkedin: () => <span data-testid="linkedin-icon" />,
}));

jest.mock("react-icons/fa6", () => ({
  FaXTwitter: () => <span data-testid="twitter-icon" />,
}));

describe("Footer Component", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="home"></div>
      <div id="about"></div>
      <div id="projects"></div>
    `;
  });

  test("renders footer component", () => {
    render(<Footer />);

    expect(
      document.querySelector("footer")
    ).toBeInTheDocument();
  });

  test("renders all footer navigation links", () => {
    render(<Footer />);

    expect(
      screen.getAllByRole("button", {
        name: "Footer Nav Link",
      })
    ).toHaveLength(footerLinks.length);

    footerLinks.forEach((link) => {
      expect(
        screen.getByText(link.title)
      ).toBeInTheDocument();
    });
  });

  test("renders all social media icons", () => {
    render(<Footer />);

    expect(screen.getByTestId("facebook-icon")).toBeInTheDocument();
    expect(screen.getByTestId("instagram-icon")).toBeInTheDocument();
    expect(screen.getByTestId("twitter-icon")).toBeInTheDocument();
    expect(screen.getByTestId("github-icon")).toBeInTheDocument();
    expect(screen.getByTestId("linkedin-icon")).toBeInTheDocument();
  });

  test("renders correct social media links", () => {
    render(<Footer />);

    // The Facebook link is also labelled "Twitter Profile", so take the second.
    expect(
      screen.getAllByLabelText("Twitter Profile")[1]
    ).toHaveAttribute(
      "href",
      "https://twitter.com/shiva_devotee"
    );

    expect(
      screen.getByLabelText("Github Profile")
    ).toHaveAttribute(
      "href",
      "https://github.com/shiva-devotee-athi"
    );

    expect(
      screen.getByLabelText("Linkedin Profile")
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/vijayathiraj"
    );

    expect(
      screen.getByLabelText("Instagram Profile")
    ).toHaveAttribute(
      "href",
      "https://www.instagram.com/shiva_devotee_athi"
    );
  });

  test("social links open in a new tab securely", () => {
    render(<Footer />);

    const links = screen.getAllByRole("link");

    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute(
        "rel",
        "noopener noreferrer"
      );
    });
  });

  test("renders copyright information", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        /© 2025 Vijayathiraj/
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /Just a simple work of imagination/
      )
    ).toBeInTheDocument();
  });

  test("scrolls to the selected section when navigation button is clicked", () => {
    const scrollIntoViewMock = jest.fn();

    document.querySelector("#about")!.scrollIntoView =
      scrollIntoViewMock;

    render(<Footer />);

    fireEvent.click(
      screen.getByText("About")
    );

    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: "smooth",
    });
  });

  test("does not throw when target section does not exist", () => {
    document.querySelector("#projects")!.remove();

    render(<Footer />);

    expect(() => {
      fireEvent.click(screen.getByText("Projects"));
    }).not.toThrow();
  });
});
