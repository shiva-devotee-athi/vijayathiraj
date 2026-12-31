
import React from "react";
import { render, screen } from "@testing-library/react";

import {
  headerLinks,
  footerLinks,
  languages,
  socialIcons,
} from "../data/navigation";

describe("navigation.tsx", () => {
  describe("headerLinks", () => {
    it("should contain all header navigation links", () => {
      expect(headerLinks).toHaveLength(6);
    });

    it("should contain the expected navigation titles", () => {
      expect(headerLinks.map((item) => item.title)).toEqual([
        "Home",
        "About",
        "Education",
        "Skills",
        "Projects",
        "Contact",
      ]);
    });

    it("should have valid href and title properties", () => {
      headerLinks.forEach((link) => {
        expect(link).toHaveProperty("href");
        expect(link).toHaveProperty("title");

        expect(link.href).toMatch(/^#/);
        expect(link.title.trim().length).toBeGreaterThan(0);
      });
    });

    it("should contain unique navigation hrefs", () => {
      const hrefs = headerLinks.map((item) => item.href);

      expect(new Set(hrefs).size).toBe(hrefs.length);
    });

    it("should contain the Home section as the first link", () => {
      expect(headerLinks[0]).toEqual({
        href: "#hero",
        title: "Home",
      });
    });
  });

  describe("footerLinks", () => {
    it("should contain five footer navigation links", () => {
      expect(footerLinks).toHaveLength(5);
    });

    it("should have valid href and title properties", () => {
      footerLinks.forEach((link) => {
        expect(link).toHaveProperty("href");
        expect(link).toHaveProperty("title");

        expect(link.href).toMatch(/^#/);
        expect(link.title.trim().length).toBeGreaterThan(0);
      });
    });

    it("should contain the expected footer navigation titles", () => {
      expect(footerLinks.map((item) => item.title)).toEqual([
        "About",
        "Education",
        "Skills",
        "Projects",
        "Contact",
      ]);
    });

    it("should have the same section links as the header except Home", () => {
      const expectedLinks = headerLinks.slice(1);

      expect(footerLinks).toEqual(expectedLinks);
    });
  });

  describe("languages", () => {
    it("should contain three supported languages", () => {
      expect(languages).toHaveLength(3);
    });

    it("should contain English, French and Japanese", () => {
      expect(languages.map((item) => item.label)).toEqual([
        "English",
        "French",
        "Japanese",
      ]);
    });

    it("should have valid language properties", () => {
      languages.forEach((language) => {
        expect(language).toHaveProperty("label");
        expect(language).toHaveProperty("value");

        expect(language.label.trim().length).toBeGreaterThan(0);
        expect(language.value).toMatch(/^[a-z]{2}$/);
      });
    });

    it("should have unique language values", () => {
      const values = languages.map((item) => item.value);

      expect(new Set(values).size).toBe(values.length);
    });

    it("should contain English as the default language option", () => {
      expect(languages[0]).toEqual({
        label: "English",
        value: "en",
      });
    });
  });

  describe("socialIcons", () => {
    it("should contain five social media profiles", () => {
      expect(socialIcons).toHaveLength(5);
    });

    it("should have all required social icon properties", () => {
      socialIcons.forEach((social) => {
        expect(social).toHaveProperty("href");
        expect(social).toHaveProperty("icon");
        expect(social).toHaveProperty("ariaLabel");
        expect(social).toHaveProperty("color");
      });
    });

    it("should contain valid HTTPS profile URLs", () => {
      socialIcons.forEach((social) => {
        expect(social.href).toMatch(/^https:\/\//);

        expect(() => new URL(social.href)).not.toThrow();
      });
    });

    it("should contain valid aria labels", () => {
      socialIcons.forEach((social) => {
        expect(social.ariaLabel.trim().length).toBeGreaterThan(0);
        expect(social.ariaLabel).toMatch(/Profile$/);
      });
    });

    it("should contain valid hexadecimal colors", () => {
      socialIcons.forEach((social) => {
        expect(social.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      });
    });

    it("should contain all expected social platforms", () => {
      expect(socialIcons.map((item) => item.ariaLabel)).toEqual([
        "Facebook Profile",
        "Instagram Profile",
        "Github Profile",
        "Linkedin Profile",
        "X Profile",
      ]);
    });

    it("should contain unique social profile URLs", () => {
      const urls = socialIcons.map((item) => item.href);

      expect(new Set(urls).size).toBe(urls.length);
    });

    it("should have valid React elements for social icons", () => {
      socialIcons.forEach((social) => {
        expect(React.isValidElement(social.icon)).toBe(true);
      });
    });

    it("should render all social icons without errors", () => {
      const { container } = render(
        <>
          {socialIcons.map((social) => (
            <a
              key={social.href}
              href={social.href}
              aria-label={social.ariaLabel}
              style={{ color: social.color }}
            >
              {social.icon}
            </a>
          ))}
        </>
      );

      socialIcons.forEach((social) => {
        expect(
          screen.getByLabelText(social.ariaLabel)
        ).toBeInTheDocument();
      });

      expect(container.querySelectorAll("a")).toHaveLength(5);
    });
  });
});
