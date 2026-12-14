import { beforeAll, describe, expect, test } from "vitest";

import { config } from "@/services/config";

import { EpicMobileAndroidSraper } from "./android";
import { EpicMobileIosSraper } from "./ios";

describe("Epic Games Mobile Scraper Contract Tests", () => {
  beforeAll(() => {
    config.loadConfig();
  });

  test.each([
    ["Android", EpicMobileAndroidSraper],
    ["iOS", EpicMobileIosSraper],
  ])("should scrape free %s games correctly", async (_, Scraper) => {
    const scraper = new Scraper(config.get());
    const results = await scraper.scrape();

    expect(results.length).toBeGreaterThan(0);

    for (const result of results) {
      expect(result.title).toBeTruthy();
      expect(result.url).toMatch(/^https:\/\/store\.epicgames\.com\//u);
      expect(result.img_url).toMatch(/^https:\/\//u);
    }
  });
});
