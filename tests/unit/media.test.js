import { expect, test } from "vitest";
import { sizedImage } from "../../src/utils/media.js";

test("resizes Unsplash photos and keeps other parameters", () => {
  const url = new URL(
    sizedImage(
      "https://images.unsplash.com/photo-1?auto=compress&fit=crop&w=1800&q=85",
      800,
    ),
  );
  expect(url.searchParams.get("w")).toBe("800");
  expect(url.searchParams.get("q")).toBe("70");
  expect(url.searchParams.get("auto")).toBe("format");
  expect(url.searchParams.get("fit")).toBe("crop");
});

test("leaves other hosts and invalid URLs unchanged", () => {
  for (const url of [
    "https://example.com/a.jpg?w=10",
    "not a url",
    "",
    undefined,
  ])
    expect(sizedImage(url, 800)).toBe(url);
});
