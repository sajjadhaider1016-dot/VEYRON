import { expect, type Page } from "@playwright/test";

export const hasAccounts = Boolean(process.env.E2E_ADMIN_PASSWORD && process.env.E2E_EDITOR_PASSWORD);

export async function signIn(page: Page, role: "admin" | "editor") {
  const email = role === "admin" ? process.env.E2E_ADMIN_EMAIL! : process.env.E2E_EDITOR_EMAIL!;
  const password = role === "admin" ? process.env.E2E_ADMIN_PASSWORD! : process.env.E2E_EDITOR_PASSWORD!;
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
}

/** A unique, recognisable value for one test run. */
export const runId = () => `e2e-${Date.now().toString(36)}`;
