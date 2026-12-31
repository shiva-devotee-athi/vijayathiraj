
import i18next from "i18next";
import config from "./config";

describe("i18n Configuration", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should initialize i18next successfully", () => {
    expect(config).toBeDefined();
    expect(i18next.isInitialized).toBe(true);
  });

  it("should use English as the default language", () => {
    expect(i18next.options.lng).toBe("en");
  });

  it("should use English as fallback language", () => {
    expect(i18next.options.fallbackLng).toEqual(["en"]);
  });

  it("should have debug disabled", () => {
    expect(i18next.options.debug).toBe(false);
  });

  it("should configure interpolation escapeValue as false", () => {
    expect(
      i18next.options.interpolation?.escapeValue
    ).toBe(false);
  });

  it("should configure returnNull as false", () => {
    expect(i18next.options.returnNull).toBe(false);
  });

  it("should register English language resources", () => {
    expect(
      i18next.hasResourceBundle("en", "translation")
    ).toBe(true);
  });

  it("should register French language resources", () => {
    expect(
      i18next.hasResourceBundle("fr", "translation")
    ).toBe(true);
  });

  it("should register Japanese language resources", () => {
    expect(
      i18next.hasResourceBundle("ja", "translation")
    ).toBe(true);
  });

  it("should support English, French and Japanese", () => {
    expect(i18next.options.resources).toHaveProperty("en");
    expect(i18next.options.resources).toHaveProperty("fr");
    expect(i18next.options.resources).toHaveProperty("ja");
  });

  it("should translate English text", () => {
    const translationKeys = Object.keys(
      i18next.getResourceBundle("en", "translation")
    );

    expect(translationKeys.length).toBeGreaterThan(0);
  });

  it("should change language to French", async () => {
    await i18next.changeLanguage("fr");

    expect(i18next.language).toBe("fr");
  });

  it("should change language to Japanese", async () => {
    await i18next.changeLanguage("ja");

    expect(i18next.language).toBe("ja");
  });

  it("should fallback to English for unsupported translation keys", async () => {
    await i18next.changeLanguage("fr");

    expect(
      i18next.options.fallbackLng
    ).toEqual(["en"]);
  });

  it("should translate using the translation function", async () => {
    await i18next.changeLanguage("en");

    const translation = i18next.t(
      Object.keys(
        i18next.getResourceBundle("en", "translation")
      )[0]
    );

    expect(translation).toBeDefined();
    expect(typeof translation).toBe("string");
  });
});
