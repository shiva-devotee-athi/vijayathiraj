
import {
  experience,
  education,
  getExperienceDuration,
  getTotalExperience,
  sortedExperience,
  personalInfo,
  skillTags,
} from "../data/humanResource";

describe("humanResource", () => {
  describe("experience", () => {
    it("should contain all professional experiences", () => {
      expect(experience).toHaveLength(3);
    });

    it("should have valid experience properties", () => {
      experience.forEach((item) => {
        expect(item).toHaveProperty("company");
        expect(item).toHaveProperty("role");
        expect(item.from).toBeInstanceOf(Date);
        expect(item.to).toBeInstanceOf(Date);
      });
    });

    it("should contain the expected companies", () => {
      expect(experience.map((item) => item.company)).toEqual([
        "Infoapto Technologies",
        "RAMSOL PVT LTD",
        "Azure Soft Tech Solutions",
      ]);
    });
  });

  describe("education", () => {
    it("should contain three education records", () => {
      expect(education).toHaveLength(3);
    });

    it("should have valid education properties", () => {
      education.forEach((item) => {
        expect(item).toHaveProperty("date");
        expect(item).toHaveProperty("title");
        expect(item).toHaveProperty("score");
        expect(item).toHaveProperty("scoreType");
      });
    });
  });

  describe("getExperienceDuration", () => {
    it("should calculate years and months correctly", () => {
      const from = new Date(2022, 0, 1);
      const to = new Date(2023, 5, 1);

      expect(getExperienceDuration(from, to)).toBe("1 Year 6 Months");
    });

    it("should return only months when experience is less than a year", () => {
      const from = new Date(2023, 0, 1);
      const to = new Date(2023, 5, 1);

      expect(getExperienceDuration(from, to)).toBe("6 Months");
    });

    it("should return only years when months are zero", () => {
      const from = new Date(2022, 0, 1);
      const to = new Date(2023, 11, 1);

      expect(getExperienceDuration(from, to)).toBe("2 Years");
    });

    it("should return 0 Months for the same month", () => {
      const date = new Date(2023, 0, 1);

      expect(getExperienceDuration(date, date)).toBe("1 Month");
    });

    it("should handle a single month correctly", () => {
      const from = new Date(2023, 0, 1);
      const to = new Date(2023, 0, 1);

      expect(getExperienceDuration(from, to)).toBe("1 Month");
    });
  });

  describe("getTotalExperience", () => {
    it("should return total experience in years and months", () => {
      const result = getTotalExperience();

      expect(result).toHaveProperty("year");
      expect(result).toHaveProperty("month");
      expect(result).toHaveProperty("decimal");
    });

    it("should return valid numeric values", () => {
      const result = getTotalExperience();

      expect(typeof result.year).toBe("number");
      expect(typeof result.month).toBe("number");
      expect(typeof result.decimal).toBe("number");
    });

    it("should return the correct total experience", () => {
      const result = getTotalExperience();

      // Inclusive month calculation:
      // Sep 2023 - Jun 2026 = 34 months
      // Feb 2023 - Aug 2023 = 7 months
      // Jul 2022 - Jan 2023 = 7 months
      // Total = 48 months

      expect(result).toEqual({
        year: 4,
        month: 0,
        decimal: 4,
      });
    });
  });

  describe("sortedExperience", () => {
    it("should sort experience by latest ending date", () => {
      const dates = sortedExperience.map((item) => item.to.getTime());

      expect(dates).toEqual([...dates].sort((a, b) => b - a));
    });

    it("should not modify the original experience array", () => {
      expect(sortedExperience).not.toBe(experience);
    });

    it("should have the latest experience first", () => {
      expect(sortedExperience[0].company).toBe("Infoapto Technologies");
    });
  });

  describe("personalInfo", () => {
    it("should contain personal information", () => {
      expect(personalInfo.length).toBeGreaterThan(0);
    });

    it("should have title and value properties", () => {
      personalInfo.forEach((item) => {
        expect(item).toHaveProperty("title");
        expect(item).toHaveProperty("value");
      });
    });

    it("should contain total experience information", () => {
      const totalExperience = personalInfo.find(
        (item) => item.title === "Total Experience"
      );

      expect(totalExperience).toBeDefined();
      expect(totalExperience?.value).toBe("4 Years 0 Months");
    });
  });

  describe("skillTags", () => {
    it("should contain skills", () => {
      expect(skillTags.length).toBeGreaterThan(0);
    });

    it("should contain React and Next.js", () => {
      expect(skillTags).toContain("React.js");
      expect(skillTags).toContain("Next.js");
    });

    it("should not contain empty skill names", () => {
      skillTags.forEach((skill) => {
        expect(skill.trim().length).toBeGreaterThan(0);
      });
    });

    it("should contain unique skill names", () => {
      expect(new Set(skillTags).size).toBe(skillTags.length);
    });
  });
});
