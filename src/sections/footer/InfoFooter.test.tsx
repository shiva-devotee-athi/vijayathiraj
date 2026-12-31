
import React from "react";
import { render, screen } from "@testing-library/react";
import InfoFooter from "./InfoFooter";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("next/link", () => {
  return ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  );
});

jest.mock("react-icons/fa", () => ({
  FaFacebook: () => <span data-testid="facebook-icon" />,
  FaGithub: () => <span data-testid="github-icon" />,
  FaInstagram: () => <span data-testid="instagram-icon" />,
  FaLinkedin: () => <span data-testid="linkedin-icon" />,
}));

jest.mock("react-icons/fa6", () => ({
  FaXTwitter: () => <span data-testid="twitter-icon" />,
}));

describe("InfoFooter Component", () => {
  test("renders footer component", () => {
    render(<InfoFooter />);

    expect(
      document.querySelector("footer")
    ).toBeInTheDocument();
  });

  test("renders Return to Home link", () => {
    render(<InfoFooter />);

    const homeLink = screen.getByRole("link", {
      name: "Return to Home",
    });

    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute("href", "/");
  });

  test("renders all social media icons", () => {
    render(<InfoFooter />);

    expect(screen.getByTestId("facebook-icon")).toBeInTheDocument();
    expect(screen.getByTestId("instagram-icon")).toBeInTheDocument();
    expect(screen.getByTestId("twitter-icon")).toBeInTheDocument();
    expect(screen.getByTestId("github-icon")).toBeInTheDocument();
    expect(screen.getByTestId("linkedin-icon")).toBeInTheDocument();
  });

  test("renders correct social media URLs", () => {
    render(<InfoFooter />);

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

    expect(
      screen.getAllByLabelText("Twitter Profile")[0]
    ).toHaveAttribute(
      "href",
      "https://www.facebook.com/athi.vignesh.58/"
    );
  });

  test("social media links open in a new tab securely", () => {
    render(<InfoFooter />);

    const socialLinks = screen.getAllByRole("link").filter(
      (link) => link.getAttribute("target") === "_blank"
    );

    expect(socialLinks).toHaveLength(5);

    socialLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        "rel",
        "noopener noreferrer"
      );
    });
  });

  test("renders copyright information", () => {
    render(<InfoFooter />);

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
});
