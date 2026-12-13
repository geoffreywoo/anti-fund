import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });

const trail = (page: Page) => page.locator("#top .hero-trail");

async function draw(page: Page) {
  await expect(trail(page)).toBeVisible();
  const width = page.viewportSize()!.width;
  await page.mouse.move(width - 400, 320);
  await page.mouse.move(width - 100, 320, { steps: 15 });
  await expect.poll(() => hasInk(page)).toBe(true);
}

function hasInk(page: Page) {
  // Sample the pen's path relative to the right edge, independent of random branches.
  return trail(page).evaluate((canvas: HTMLCanvasElement) =>
    canvas.width > 0 && canvas.getContext("2d")!
      .getImageData(canvas.width - 380, 316, 260, 8).data.some(value => value > 0),
  );
}

test("hero ink fades without shifting the page or blocking links", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(trail(page)).toHaveAttribute("aria-hidden", "true");
  await expect(trail(page)).toHaveCSS("pointer-events", "none");
  const positions = () => page.locator("#top h1, [data-thesis-scale], #portfolio")
    .evaluateAll(elements => elements.map(element => element.getBoundingClientRect().top));
  const before = await positions();
  expect(await hasInk(page)).toBe(false);
  await draw(page);
  expect(await positions()).toEqual(before);
  const bottom = await trail(page).evaluate(canvas => canvas.getBoundingClientRect().bottom);
  expect(bottom).toBeLessThanOrEqual(before[1]);
  for (const link of await page.locator("#top a").all()) {
    await link.click({ trial: true });
  }
  await expect.poll(() => hasInk(page)).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(trail(page)).toBeHidden();
  expect(await positions()).toEqual(before);
});

test("reduced motion disables the trail even mid-stroke", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(trail(page)).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await draw(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(trail(page)).toBeHidden();
  await expect(trail(page)).toHaveJSProperty("width", 0);
});

test("mouse movement still draws after resizing to a narrow window", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await draw(page);
  await page.setViewportSize({ width: 499, height: 900 });
  await expect(trail(page)).toHaveJSProperty("width", 0);
  await draw(page);
  await expect(trail(page)).toHaveJSProperty("width", 499);
});

test("the eye opens beside the headline and fades with the trail", async ({ page }) => {
  await page.setViewportSize({ width: 499, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  // The eye uses opaque ink. Even overlapping branches stay translucent.
  const eyeVisible = () => trail(page).evaluate((canvas: HTMLCanvasElement) => {
    if (!canvas.width) return false;
    const pixels = canvas.getContext("2d")!.getImageData(355, 180, 85, 60).data;
    let dark = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 190) dark++;
    return dark > 100;
  });
  expect(await eyeVisible()).toBe(false);
  await draw(page);
  await expect.poll(eyeVisible).toBe(true);
  await expect.poll(eyeVisible).toBe(false);
});

test.describe("wide touch screens", () => {
  test.use({ hasTouch: true });

  test("touch input leaves the hero static", async ({ page }) => {
    await page.goto("/");
    await page.touchscreen.tap(960, 320);
    await expect(trail(page)).toBeHidden();
    await expect(trail(page)).toHaveJSProperty("width", 0);
  });
});
