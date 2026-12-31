import { expect, test } from "@playwright/test";

test("student1 logs in, creates an appointment and sees it in the list", async ({ page }) => {
  await page.goto("/login?callbackUrl=/dashboard");
  await page.getByLabel("Username").fill("student1");
  await page.getByLabel("Password").fill("pass1234");
  await page.getByRole("button", { name: "Login" }).click();
  await page.waitForURL((u) => u.pathname === "/dashboard");

  const slotId = String(10 + Math.floor(Math.random() * 14));
  await page.getByLabel("Clinic slot ID").fill(slotId);
  await page.getByLabel("Reason").fill("Fever and headache");
  await page.getByRole("button", { name: "Book" }).click();

  await expect(page.getByTestId("booking-list")).toContainText("Fever and headache");
});
