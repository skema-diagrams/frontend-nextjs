import { expect, test } from "playwright/test";

test.describe("/erd parse errors and templates", () => {
  test("invalid DSL shows an alert, keeps the last diagram, and a template clears it", async ({ page }) => {
    await page.goto("/erd");
    const editor = page.getByLabel("ERD DSL editor");
    // Next.js adds its own empty role="alert" route announcer, so match ours by content.
    const alert = page.getByRole("alert").filter({ hasText: /problems? found/ });

    // Start from a known valid diagram.
    await page.getByRole("group", { name: "Example templates" }).getByRole("button", { name: "Blog" }).click();
    await expect(page.getByRole("heading", { name: "comments", level: 3 })).toBeVisible();
    await expect(alert).toHaveCount(0);

    // Failure path: one-line entity blocks are invalid.
    await editor.fill("products { id string pk }");
    await expect(alert).toBeVisible();
    await expect(alert).toContainText("Showing the last valid diagram");
    await expect(alert).toContainText("Line 1");
    await expect(editor).toHaveAttribute("aria-invalid", "true");
    // Previous diagram is retained.
    await expect(page.getByRole("heading", { name: "comments", level: 3 })).toBeVisible();

    // Recovery: a template replaces the DSL and clears the error.
    await page.getByRole("button", { name: "E-commerce" }).click();
    await expect(alert).toHaveCount(0);
    await expect(editor).toHaveAttribute("aria-invalid", "false");
    for (const table of ["customers", "orders", "order_items", "payments"]) {
      await expect(page.getByRole("heading", { name: table, level: 3, exact: true })).toBeVisible();
    }
  });
});
