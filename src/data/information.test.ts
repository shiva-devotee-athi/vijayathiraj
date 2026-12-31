
import {
  educationDetails,
  educationInstidutionGallery,
  marqueeHeadlines,
  hoppieImage,
  projects,
  statistics,
  books,
  workExperience,
} from "../data/information";

describe("information", () => {
  describe("educationDetails", () => {
    it("should contain three education records", () => {
      expect(educationDetails).toHaveLength(3);
    });

    it("should contain all required education properties", () => {
      educationDetails.forEach((item) => {
        expect(item).toHaveProperty("date");
        expect(item).toHaveProperty("title");
        expect(item).toHaveProperty("shortTitle");
        expect(item).toHaveProperty("tinyTitle");
        expect(item).toHaveProperty("imgSrc");
        expect(item).toHaveProperty("position");
        expect(item).toHaveProperty("description");
      });
    });

    it("should contain valid image paths", () => {
      educationDetails.forEach((item) => {
        expect(item.imgSrc).toMatch(/^\/images\/education\//);
      });
    });

    it("should contain valid descriptions", () => {
      educationDetails.forEach((item) => {
        expect(item.description.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe("educationInstidutionGallery", () => {
    it("should contain gallery images", () => {
      expect(educationInstidutionGallery.length).toBeGreaterThan(0);
    });

    it("should have unique gallery IDs", () => {
      const ids = educationInstidutionGallery.map((item) => item.id);

      expect(new Set(ids).size).toBe(ids.length);
    });

    it("should have valid gallery image properties", () => {
      educationInstidutionGallery.forEach((item) => {
        expect(item).toHaveProperty("id");
        expect(item).toHaveProperty("category");
        expect(item).toHaveProperty("src");
        expect(item.src).toMatch(/^\/images\/education\//);
      });
    });

    it("should contain MSC, BSC and Class XII categories", () => {
      const categories = [
        ...new Set(
          educationInstidutionGallery.map((item) => item.category)
        ),
      ];

      expect(categories).toEqual(
        expect.arrayContaining(["MSC", "BSC", "Class XII"])
      );
    });
  });

  describe("marqueeHeadlines", () => {
    it("should contain marquee headlines", () => {
      expect(marqueeHeadlines.length).toBeGreaterThan(0);
    });

    it("should contain important technology headlines", () => {
      expect(marqueeHeadlines).toContain("FULL STACK DEVELOPMENT");
      expect(marqueeHeadlines).toContain("REACT & NEXT.JS EXPERT");
    });

    it("should not contain empty headlines", () => {
      marqueeHeadlines.forEach((headline) => {
        expect(headline.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe("hoppieImage", () => {
    it("should contain hobby image chunks", () => {
      expect(hoppieImage.length).toBeGreaterThan(0);
    });

    it("should have three images in every chunk", () => {
      hoppieImage.forEach((item) => {
        expect(item.chunk).toHaveLength(3);
      });
    });

    it("should have valid image properties", () => {
      hoppieImage.forEach((item) => {
        item.chunk.forEach((image) => {
          expect(image).toHaveProperty("title");
          expect(image).toHaveProperty("image");
          expect(image.image).toMatch(/^\/images\/hoppies\//);
        });
      });
    });
  });

  describe("projects", () => {
    it("should contain professional and personal projects", () => {
      expect(projects.length).toBeGreaterThan(0);

      expect(projects.some((item) => item.type === "Professional")).toBe(true);
      expect(projects.some((item) => item.type === "Personal")).toBe(true);
    });

    it("should have all required project properties", () => {
      projects.forEach((project) => {
        expect(project).toHaveProperty("type");
        expect(project).toHaveProperty("title");
        expect(project).toHaveProperty("description");
        expect(project).toHaveProperty("src");
        expect(project).toHaveProperty("link");
        expect(project).toHaveProperty("color");
        expect(project).toHaveProperty("skills");
      });
    });

    it("should have valid project categories", () => {
      projects.forEach((project) => {
        expect(["Professional", "Personal"]).toContain(project.type);
      });
    });

    it("should have unique project titles", () => {
      const titles = projects.map((project) => project.title);

      expect(new Set(titles).size).toBe(titles.length);
    });

    it("should have at least one skill for each project", () => {
      projects.forEach((project) => {
        expect(project.skills.length).toBeGreaterThan(0);
      });
    });

    it("should contain the RECRUBOT project", () => {
      expect(
        projects.some((project) =>
          project.title.includes("RECRUBOT")
        )
      ).toBe(true);
    });

    it("should contain valid project image paths", () => {
      projects.forEach((project) => {
        expect(project.src).toMatch(/^\/images\/project\//);
      });
    });
  });

  describe("statistics", () => {
    it("should contain academic statistics", () => {
      expect(statistics.length).toBeGreaterThan(0);
    });

    it("should have number and label properties", () => {
      statistics.forEach((item) => {
        expect(item).toHaveProperty("number");
        expect(item).toHaveProperty("label");
      });
    });

    it("should contain expected academic statistics", () => {
      expect(statistics).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            number: "7.29",
            label: "BSC (CGPA)",
          }),
          expect.objectContaining({
            number: "79.42%",
            label: "HSC (Class XII)",
          }),
        ])
      );
    });
  });

  describe("books", () => {
    it("should contain book records", () => {
      expect(books.length).toBeGreaterThan(0);
    });

    it("should have valid book properties", () => {
      books.forEach((book) => {
        expect(book).toHaveProperty("title");
        expect(book).toHaveProperty("author");
        expect(book).toHaveProperty("image");
        expect(book).toHaveProperty("status");
      });
    });

    it("should contain valid image paths", () => {
      books.forEach((book) => {
        expect(book.image).toMatch(/^\/images\/books\//);
      });
    });

    it("should have completed reading status", () => {
      books.forEach((book) => {
        expect(book.status).toBe("completed");
      });
    });

    it("should contain The Alchemist", () => {
      expect(
        books.some((book) => book.title === "The Alchemist")
      ).toBe(true);
    });
  });

  describe("workExperience", () => {
    it("should contain work experience records", () => {
      expect(workExperience.length).toBeGreaterThan(0);
    });

    it("should have valid work experience properties", () => {
      workExperience.forEach((item) => {
        expect(item).toHaveProperty("company");
        expect(item).toHaveProperty("role");
        expect(item).toHaveProperty("description");
        expect(item.from).toBeInstanceOf(Date);
        expect(item.to).toBeInstanceOf(Date);
      });
    });

    it("should contain Infoapto Technologies", () => {
      expect(
        workExperience.some(
          (item) => item.company === "Infoapto Technologies"
        )
      ).toBe(true);
    });

    it("should contain the AI & Machine Learning Aspirant entry", () => {
      expect(
        workExperience.some(
          (item) => item.role === "AI & Machine Learning Aspirant"
        )
      ).toBe(true);
    });

    it("should have valid descriptions", () => {
      workExperience.forEach((item) => {
        expect(item.description.trim().length).toBeGreaterThan(0);
      });
    });
  });
});
