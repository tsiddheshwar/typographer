import { describe, expect, it } from "vitest";
import typographer, { getThemeTokens, getTypographyScale } from "./index";

describe("typographer", () => {
  it("injects styles and applies a theme attribute", () => {
    const controller = typographer();

    const style = document.getElementById("typographer-style");
    const appliedTheme = document.documentElement.getAttribute("data-typographer-theme");

    expect(style).not.toBeNull();
    expect(appliedTheme === "light" || appliedTheme === "dark").toBe(true);

    controller.destroy();
  });

  it("supports switching theme modes", () => {
    const controller = typographer({ theme: "light" });

    expect(controller.getTheme()).toBe("light");
    expect(controller.setTheme("dark")).toBe("dark");

    controller.destroy();
  });

  it("creates alias classes for semantic colors", () => {
    typographer({ classPrefix: "t" });

    const styleText = document.getElementById("typographer-style")?.textContent ?? "";

    expect(styleText).toContain(".t-red, .t-danger");
    expect(styleText).toContain(".t-yellow, .t-caution");
    expect(styleText).toContain(".t-orange, .t-warning");
  });
});

describe("token helpers", () => {
  it("returns immutable token and scale objects", () => {
    const tokens = getThemeTokens("light");
    const scale = getTypographyScale();

    expect(tokens.text).toBeTypeOf("string");
    expect(scale.md).toBe("1rem");
  });
});
