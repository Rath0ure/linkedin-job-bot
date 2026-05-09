import { test } from '@playwright/test';
import { JobPage } from '../pages/JobPage';
import { config } from '../config/config';

test.describe('LinkedIn Job Automation', () => {
  test('Search and list jobs based on keywords', async ({ page }) => {
    const jobPage = new JobPage(page);

    for (const keyword of config.keywords) {
      console.log(`Searching for: ${keyword} in ${config.location}`);
      await jobPage.searchJobs(keyword, config.location);
      
      const titles = await jobPage.getJobTitles();
      console.log(`Found ${titles.length} jobs for ${keyword}:`);
      titles.slice(0, 5).forEach((title, index) => {
        console.log(`${index + 1}. ${title.trim()}`);
      });
      
      // Example: Click the first job and try to apply
      if (titles.length > 0) {
        await jobPage.jobCards.first().click();
        await page.waitForTimeout(2000); // Wait for job details to load
        await jobPage.applyToJob();
      }
    }
  });
});
