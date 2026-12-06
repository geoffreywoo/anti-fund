import { expect, test } from "@playwright/test";

test("the agent reader displays and copies the public Markdown file", async ({
  page, request, context,
}) => {
  const response = await request.get("/llms.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/markdown\b.*charset=utf-8/i);
  const markdown = await response.text();
  expect(markdown).toMatch(/^# Anti Fund\s/);

  await page.goto("/");
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute("href", /\/llms\.txt$/);
  for (const paragraph of await page.locator("#top .hero-lede").allInnerTexts()) {
    expect(markdown).toContain(paragraph);
  }
  const founderQuestion = "What do you look for in a founder?";
  const faq = page.locator("#faq");
  await faq.locator("summary").click();
  await faq.getByRole("button", { name: founderQuestion, exact: true }).click();
  const answer = await faq.getByRole("region", { name: founderQuestion, exact: true }).innerText();
  expect(markdown).toContain(`### ${founderQuestion}\n\n${answer}`);
  for (const link of await page.locator("[data-company] a:has([data-portfolio-logo])").all()) {
    expect(markdown).toContain(`[${await link.textContent()}](${await link.getAttribute("href")})`);
  }
  const ramp = markdown.split("\n").find((line) => line.startsWith("- [Ramp]"));
  expect(ramp).toMatch(/Seed \(personal investment\).*Series B \(personal investment\).*Series D/);
  expect(ramp).not.toContain("Series D (personal investment)");
  expect(markdown).toContain("## Firm snapshot");
  expect(markdown).toContain("## Anti Fund Manifesto");
  expect(markdown).toContain("## Field notes & conversations");
  expect(markdown).toContain("Eric Glyman");
  expect(markdown).toContain("Gianluca Bencomo");
  expect(markdown).toContain("technical underwriting");
  const view = page.getByRole("navigation", { name: "Site view" });
  await expect(view.getByRole("link", { name: "Human" })).toHaveAttribute("aria-current", "page");
  await view.getByRole("link", { name: "Agent" }).click();
  await expect(page).toHaveURL(/\/agent$/);
  await expect(view.getByRole("link", { name: "Agent" })).toHaveAttribute("aria-current", "page");
  expect(await page.locator("main pre").textContent()).toBe(markdown);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy markdown" }).click();
  await expect(page.getByRole("status")).toHaveText("Copied.");
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(markdown);
  await page.getByRole("link", { name: "Open /llms.txt" }).click();
  await expect(page).toHaveURL(/\/llms\.txt$/);
  expect(await page.locator("body").innerText()).toBe(markdown);
  await page.goBack();
  await view.getByRole("link", { name: "Human" }).click();
  await expect(page.locator("#top h1")).toBeVisible();
});

test("mobile visitors can switch views and read the profile without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 712 } });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const view = page.getByRole("navigation", { name: "Site view" });
    await view.getByRole("link", { name: "Agent" }).click();
    await expect(page.locator("main pre")).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await view.getByRole("link", { name: "Human" }).click();
    await expect(page.locator("#top h1")).toBeVisible();
  } finally {
    await context.close();
  }
});
