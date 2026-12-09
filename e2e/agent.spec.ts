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
  await expect(page.locator('link[rel="alternate"][type="application/json"]')).toHaveAttribute("href", /\/portfolio\.json$/);

  const mdNeg = await request.get("/", { headers: { Accept: "text/markdown" } });
  expect(mdNeg.status()).toBe(200);
  expect(mdNeg.headers()["content-type"]).toMatch(/^text\/markdown\b/i);
  expect(await mdNeg.text()).toBe(markdown);

  const jsonRes = await request.get("/portfolio.json");
  expect(jsonRes.status()).toBe(200);
  expect(jsonRes.headers()["content-type"]).toMatch(/^application\/json\b/i);
  const portfolioData = await jsonRes.json();
  expect(portfolioData.summary.total).toBe(57);
  expect(portfolioData.summary.fundInvestments).toBe(55);
  expect(portfolioData.summary.personalInvestments).toBe(2);
  expect(portfolioData.investments).toHaveLength(57);
  const rampRecord = portfolioData.investments.find((item: { slug: string }) => item.slug === "ramp");
  expect(rampRecord?.investorScope).toBe("mixed");
  expect(rampRecord?.rounds).toEqual([
    { stage: "Seed", year: 2019, investor: "geoff-woo-personal" },
    { stage: "Series B", investor: "geoff-woo-personal" },
    { stage: "Series D", investor: "anti-fund" },
  ]);
  const chronosphereRecord = portfolioData.investments.find(
    (item: { slug: string }) => item.slug === "chronosphere",
  );
  expect(chronosphereRecord?.status).toBe("acquired");
  expect(chronosphereRecord?.rounds).toEqual([
    { stage: "Seed", year: 2019, investor: "geoff-woo-personal" },
  ]);
  expect(chronosphereRecord?.events).toEqual([{ type: "acquisition" }]);

  const robotsRes = await request.get("/robots.txt");
  expect(robotsRes.status()).toBe(200);
  expect(await robotsRes.text()).toContain("Sitemap: https://antifund.com/sitemap.xml");

  const sitemapRes = await request.get("/sitemap.xml");
  expect(sitemapRes.status()).toBe(200);
  expect(await sitemapRes.text()).toContain("https://antifund.com/agent");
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
  expect(markdown).toContain("24h");
  expect(markdown).toContain("Fixed supply. Ten trillion bidders.");
  expect(markdown).toContain("Anti Fund invested in Ramp’s Series D.");
  expect(markdown).toContain("Technical underwriting");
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
