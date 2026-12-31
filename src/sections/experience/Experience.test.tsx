
import React from "react";
import { render, screen } from "@testing-library/react";
import Experience from "@/sections/experience/Experience";
import { workExperience } from "@/data/information";
import { format } from "date-fns";
import { getExperienceDuration } from "@/data/humanResource";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("framer-motion", () => {
  const React = require("react");

  return {
    motion: {
      div: ({ children, className }: any) => (
        <div className={className}>{children}</div>
      ),
    },
  };
});

jest.mock("@/data/information", () => ({
  workExperience: [
    {
      company: "Future Technologies",
      role: "Senior Software Engineer",
      from: new Date("2025-01-01"),
      to: new Date("2025-12-31"),
      description: "Working on modern web applications.",
    },
    {
      company: "Infoapto",
      role: "Software Developer",
      from: new Date("2023-01-01"),
      to: new Date("2024-12-31"),
      description: "Developed scalable applications.",
    },
    {
      company: "Ramsol",
      role: "Full Stack Developer",
      from: new Date("2021-01-01"),
      to: new Date("2022-12-31"),
      description: "Built full-stack web solutions.",
    },
    {
      company: "Azure Technologies",
      role: "Junior Developer",
      from: new Date("2019-01-01"),
      to: new Date("2020-12-31"),
      description: "Worked on frontend development.",
    },
  ],
}));

jest.mock("@/data/humanResource", () => ({
  getExperienceDuration: jest.fn(
    () => "2 years"
  ),
}));

jest.mock("@/styles/scss/auth.scss", () => ({}));

describe("Experience Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders Experience component successfully", () => {
    render(<Experience />);

    expect(
      document.querySelector(".timeline")
    ).toBeInTheDocument();
  });

  test("renders timeline outer container", () => {
    render(<Experience />);

    expect(
      document.querySelector(".timeline .outer")
    ).toBeInTheDocument();
  });

  test("renders all four experience cards", () => {
    render(<Experience />);

    const experienceCards = document.querySelectorAll(
      ".vj-pf-exp-card"
    );

    expect(experienceCards).toHaveLength(4);
  });

  test("renders all company names", () => {
    render(<Experience />);

    workExperience.forEach((experience) => {
      expect(
        screen.getByText(experience.company)
      ).toBeInTheDocument();
    });
  });

  test("renders all job roles", () => {
    render(<Experience />);

    workExperience.forEach((experience) => {
      expect(
        screen.getByText(experience.role)
      ).toBeInTheDocument();
    });
  });

  test("renders all experience descriptions", () => {
    render(<Experience />);

    workExperience.forEach((experience) => {
      expect(
        screen.getByText(experience.description)
      ).toBeInTheDocument();
    });
  });

  test("renders Future label for the latest experience", () => {
    render(<Experience />);

    expect(
      screen.getByText("Future")
    ).toBeInTheDocument();
  });

  test("renders formatted date range for second experience", () => {
    render(<Experience />);

    const expectedDateRange = `${format(
      workExperience[1].from,
      "MMM yyyy"
    )} - ${format(
      workExperience[1].to,
      "MMM yyyy"
    )}`;

    expect(
      screen.getByText(expectedDateRange)
    ).toBeInTheDocument();
  });

  test("renders formatted date range for third experience", () => {
    render(<Experience />);

    const expectedDateRange = `${format(
      workExperience[2].from,
      "MMM yyyy"
    )} - ${format(
      workExperience[2].to,
      "MMM yyyy"
    )}`;

    expect(
      screen.getByText(expectedDateRange)
    ).toBeInTheDocument();
  });

  test("renders formatted date range for fourth experience", () => {
    render(<Experience />);

    const expectedDateRange = `${format(
      workExperience[3].from,
      "MMM yyyy"
    )} - ${format(
      workExperience[3].to,
      "MMM yyyy"
    )}`;

    expect(
      screen.getByText(expectedDateRange)
    ).toBeInTheDocument();
  });

  test("calls getExperienceDuration for completed experiences", () => {
    render(<Experience />);

    expect(getExperienceDuration).toHaveBeenCalledTimes(3);

    expect(getExperienceDuration).toHaveBeenNthCalledWith(
      1,
      workExperience[1].from,
      workExperience[1].to
    );

    expect(getExperienceDuration).toHaveBeenNthCalledWith(
      2,
      workExperience[2].from,
      workExperience[2].to
    );

    expect(getExperienceDuration).toHaveBeenNthCalledWith(
      3,
      workExperience[3].from,
      workExperience[3].to
    );
  });

  test("renders experience duration values", () => {
    render(<Experience />);

    const durationElements = document.querySelectorAll(
      ".vj-pf-exp-card h6"
    );

    expect(durationElements).toHaveLength(4);

    expect(durationElements[0]).toBeEmptyDOMElement();

    expect(durationElements[1]).toHaveTextContent("2 years");
    expect(durationElements[2]).toHaveTextContent("2 years");
    expect(durationElements[3]).toHaveTextContent("2 years");
  });

  test("renders company-specific timeline classes", () => {
    render(<Experience />);

    expect(
      document.querySelector(".next-company-icon")
    ).toBeInTheDocument();

    expect(
      document.querySelector(".infoapto-icon")
    ).toBeInTheDocument();

    expect(
      document.querySelector(".ramsol-icon")
    ).toBeInTheDocument();

    expect(
      document.querySelector(".azure-icon")
    ).toBeInTheDocument();
  });

  test("renders experience cards in the correct order", () => {
    render(<Experience />);

    const companyHeadings = screen.getAllByRole("heading", {
      level: 3,
    });

    expect(companyHeadings).toHaveLength(4);

    companyHeadings.forEach((heading, index) => {
      expect(heading).toHaveTextContent(
        workExperience[index].company
      );
    });
  });

  test("renders job roles as h4 headings", () => {
    render(<Experience />);

    const roleHeadings = screen.getAllByRole("heading", {
      level: 4,
    });

    expect(roleHeadings).toHaveLength(4);
  });

  test("renders date information as h5 headings", () => {
    render(<Experience />);

    const dateHeadings = screen.getAllByRole("heading", {
      level: 5,
    });

    expect(dateHeadings).toHaveLength(4);
  });

  test("renders duration information as h6 headings", () => {
    render(<Experience />);

    const durationHeadings = screen.getAllByRole("heading", {
      level: 6,
    });

    expect(durationHeadings).toHaveLength(4);
  });
});
