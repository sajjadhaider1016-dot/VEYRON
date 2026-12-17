import { expect, test } from "@playwright/test";
import { hasAccounts, runId, signIn } from "./helpers";

test.describe.configure({ mode: "serial" });

const id = runId();
const company = `Playwright ${id}`;

test("contact form shows field errors and keeps input", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Please enter your work email.")).toBeVisible();
  await expect(page.getByText("Please choose a service.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person");
});

test("contact form submits and returns a reference", async ({ page }) => {
  await page.goto("/contact?service=ai-integration");
  await expect(page.getByLabel("What do you need?")).toHaveValue("ai-integration");
  await page.getByLabel("Full name").fill("Morgan Example");
  await page.getByLabel("Work email").fill(`${id}@example.com`);
  await page.getByLabel("Company").fill(company);
  await page.getByLabel("Country").fill("United Arab Emirates");
  await page.getByLabel("What are you trying to build or fix?").fill("We need help connecting our CRM to an AI assistant for proposals.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3200); // The server rejects forms completed faster than a person could.
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("heading", { name: /Your message has arrived/ })).toBeVisible();
  await expect(page.getByText(/Your reference:/)).toBeVisible();
});

test.describe("admin", () => {
  test.skip(!hasAccounts, "Set E2E_* accounts (see TESTING.md)");

  test("admin finds the new lead, updates it and adds a private note", async ({ page }) => {
    await signIn(page, "admin");
    await page.goto(`/admin/leads?q=${encodeURIComponent(company)}`);
    await page.getByRole("link", { name: "Morgan Example" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Morgan Example" })).toBeVisible();

    await page.getByLabel("Status").selectOption("discovery_scheduled");
    await page.getByLabel("Priority").selectOption("high");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Lead updated.")).toBeVisible();

    await page.getByLabel("Add a note").fill(`Note ${id}`);
    await page.getByRole("button", { name: "Add note" }).click();
    await expect(page.getByText("Note added.")).toBeVisible();

    await page.reload();
    await expect(page.getByLabel("Status")).toHaveValue("discovery_scheduled");
    await expect(page.getByText(`Note ${id}`)).toBeVisible();
    await expect(page.getByText(/Status changed from New to Discovery scheduled/)).toBeVisible();
  });

  test("CSV export downloads for admins", async ({ page }) => {
    await signIn(page, "admin");
    const res = await page.request.get(`/admin/leads/export?q=${encodeURIComponent(company)}`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("text/csv");
    expect(await res.text()).toContain(company);
  });

  test("admin deletes the test lead after confirming", async ({ page }) => {
    await signIn(page, "admin");
    await page.goto(`/admin/leads?q=${encodeURIComponent(company)}`);
    await page.getByRole("link", { name: "Morgan Example" }).click();
    await page.getByRole("button", { name: "Delete" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: "Delete" })).toBeDisabled();
    await dialog.getByLabel(/Type DELETE/).fill("DELETE");
    await dialog.getByRole("button", { name: "Delete" }).click();
    await expect(page).toHaveURL(/deleted=1/);
  });

  test("editors cannot open leads or settings", async ({ page }) => {
    await signIn(page, "editor");
    await expect(page.getByRole("link", { name: "Leads" })).toHaveCount(0);
    await page.goto("/admin/leads");
    await expect(page).toHaveURL(/denied=1/);
    const csv = await page.request.get("/admin/leads/export");
    expect(csv.status()).toBe(404);
  });

  test("an article goes from draft to public and back", async ({ page }) => {
    const title = `Draft article ${id}`;
    const slug = `draft-article-${id}`;
    await signIn(page, "editor");
    await page.goto("/admin/insights/new");
    await page.getByLabel("Title", { exact: true }).fill(title);
    await page.getByLabel("Excerpt").fill("A test article created by the end-to-end suite.");
    await page.getByLabel(/^Body/).fill("## Hello\n\nThis is **bold** and <script>alert(1)</script> is not rendered.");
    await page.getByLabel("Category").fill("Testing");
    await page.getByRole("button", { name: "Create article" }).click();
    await expect(page.getByText("Created.")).toBeVisible();

    const editUrl = page.url();
    await page.goto(`/insights/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("isn't here");
    await page.goto(editUrl);

    await page.getByLabel("Status").selectOption("published");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Article saved and published.")).toBeVisible();

    // The slug was visited while it was a draft. Publishing revalidates the path; the
    // cache may serve the old "not found" once while it regenerates (stale-while-revalidate).
    await expect
      .poll(async () => {
        await page.goto(`/insights/${slug}`);
        return page.getByRole("heading", { level: 1, name: title }).count();
      }, { timeout: 20_000, intervals: [500, 1000, 2000] })
      .toBe(1);
    await expect(page.locator(".prose-vyron strong")).toHaveText("bold");
    await expect(page.locator(".prose-vyron script")).toHaveCount(0);

    await page.goto("/admin/insights");
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "Delete" }).click();
    await page.getByRole("dialog").getByLabel(/Type DELETE/).fill("DELETE");
    await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
    await expect(page).toHaveURL(/deleted=1/);
    await page.goto(`/insights/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("isn't here");
  });

  test("a product edit appears on the public products page", async ({ page }) => {
    await signIn(page, "editor");
    await page.goto("/admin/products");
    await page.getByRole("link", { name: "InsightDocs", exact: true }).click();
    const tagline = page.getByLabel("Tagline");
    const original = await tagline.inputValue();
    await tagline.fill(`${original} ${id}`);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Product saved.")).toBeVisible();
    await page.goto("/products");
    await expect(page.getByText(id)).toBeVisible();
    await page.goto("/admin/products");
    await page.getByRole("link", { name: "InsightDocs", exact: true }).click();
    await page.getByLabel("Tagline").fill(original);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Product saved.")).toBeVisible();
  });
});
