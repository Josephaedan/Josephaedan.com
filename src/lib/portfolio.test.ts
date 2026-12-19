import { describe, expect, it } from "vitest";
import { getPortfolioEntries } from "./portfolio";

describe("getPortfolioEntries", () => {
  it("orders entries newest Published first, ties by Title", async () => {
    const projects = await getPortfolioEntries("projects");
    expect(projects.length).toBeGreaterThan(1);
    for (let i = 1; i < projects.length; i++) {
      const prev = projects[i - 1]!;
      const cur = projects[i]!;
      const diff = prev.Published.getTime() - cur.Published.getTime();
      expect(diff >= 0).toBe(true);
      if (diff === 0) expect(prev.Title.localeCompare(cur.Title)).toBeLessThan(0);
    }
  });

  it("resolves Technologies to Technology entries", async () => {
    const experience = (await getPortfolioEntries("experience"))[0]!;
    expect(experience.Technologies.length).toBeGreaterThan(0);
    for (const tech of experience.Technologies) {
      expect(tech.collection).toBe("technologies");
      expect(tech.data.URL).toMatch(/^https?:\/\//);
    }
  });

  it("gives entries their id and a renderable body", async () => {
    const education = (await getPortfolioEntries("education"))[0]!;
    expect(education.id).toBe("nus");
    expect(typeof education.Content).toBe("function");
  });

  it("leaves collections without Technologies untouched", async () => {
    const achievements = await getPortfolioEntries("achievements");
    expect(achievements.every((a) => !("Technologies" in a))).toBe(true);
  });
});
