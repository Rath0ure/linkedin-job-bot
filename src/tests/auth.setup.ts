import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { config } from "../config/config";
import * as fs from "fs";

setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Check if we already have a valid session
  if (fs.existsSync(config.authFile)) {
    console.log("Found existing auth state, checking if still valid...");
    await page.goto(config.linkedinUrl);
    // If we are redirected to feed, we are logged in
    if (page.url().includes("/feed")) {
      console.log("Already logged in.");
      return;
    }
  }

  console.log("Navigating to login page...");
  await loginPage.goto();

  // Replace with actual credentials, ideally from environment variables
  const USERNAME =
    process.env.LINKEDIN_USERNAME || "rathoureprince98@gmail.com";
  const PASSWORD = process.env.LINKEDIN_PASSWORD || "Seerat@1998";

  console.log("Attempting to log in...");
  await loginPage.login(USERNAME, PASSWORD);

  // For this bot, we'll wait for the user to be on the feed page
  // This allows handling 2FA manually if needed during the first run.
  await expect(page).toHaveURL(/.*linkedin.com\/feed/, { timeout: 60000 });

  await page.context().storageState({ path: config.authFile });
  console.log("Auth state saved to", config.authFile);
});
