import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/services",
  "/services/ai-automation",
  "/services/software-development",
  "/services/ai-integration",
  "/industries",
  "/industries/professional-services",
  "/industries/consulting",
  "/industries/agencies",
  "/work",
  "/work/optistock-ai",
  "/products",
  "/insights",
  "/insights/ai-agents-vs-traditional-automation",
  "/contact",
  "/privacy",
  "/terms",
];

for (const path of routes) {
  test(`${path} loads with one h1, a canonical link and no page errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator("main#main")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("unknown pages return 404", async ({ page }) => {
  expect((await page.goto("/this-page-does-not-exist"))?.status()).toBe(404);
});

test("unknown slugs show the not-found page and are never indexed", async ({ page }) => {
  // In production the very first request for an unknown slug can be answered from the
  // static fallback (200) before the 404 is cached; the page is noindex either way.
  for (const path of [`/work/not-a-project-${Date.now()}`, `/insights/missing-${Date.now()}`, "/services/missing"]) {
    const res = await page.goto(path);
    expect([200, 404], path).toContain(res?.status());
    await expect(page.getByRole("heading", { level: 1 })).toContainText("isn't here");
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  }
});

test("primary navigation reaches each section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const label of ["Services", "Industries", "Work", "Products", "About", "Insights"]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${label.toLowerCase()}$`));
  }
});

test("hero shows the brand statement and calls to action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Intelligence.");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Engineered for impact.");
  await expect(page.getByRole("link", { name: "Discuss your project" }).first()).toBeVisible();
});

test("workflow demo is labelled and runs on sample data", async ({ page }) => {
  await page.goto("/#demo");
  const demo = page.locator("#demo");
  await expect(demo).toContainText(/sample data/i);
  await demo.getByRole("button", { name: "Invoice", exact: true }).click();
  await demo.getByRole("button", { name: "Run the workflow" }).click();
  await expect(demo).toContainText("INV-20931", { timeout: 15_000 });
});

test("work filter narrows projects by type", async ({ page }) => {
  await page.goto("/work");
  const all = await page.locator("article").count();
  await page.getByRole("button", { name: /^Experiment/ }).click();
  await expect.poll(() => page.locator("article").count()).toBeLessThan(all);
});

test("products show an honest status", async ({ page }) => {
  await page.goto("/products");
  await expect(page.getByText("In development").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "InsightDocs" })).toBeVisible();
});

test("admin pages are not indexable and redirect visitors to sign in", async ({ page, request }) => {
  const res = await request.get("/admin/leads", { maxRedirects: 0 });
  expect([302, 307]).toContain(res.status());
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /admin");
});

test("security headers are present", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
});
