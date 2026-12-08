import { expect, type Locator } from "@playwright/test";

export async function expectPhotoHeading(heading: Locator, imagePath: string) {
  const image = heading.locator("img").first();
  await expect(image).toHaveAttribute("alt", "");
  const src = new URL((await image.getAttribute("src"))!, heading.page().url());
  expect(src.searchParams.get("url") ?? src.pathname).toBe(`/images/headings/${imagePath}.webp`);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  expect((await image.boundingBox())?.width).toBe(heading.page().viewportSize()?.width);
}
