import { Page, Locator } from '@playwright/test';
import { config } from '../config/config';

export class JobPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly locationInput: Locator;
  readonly jobCards: Locator;
  readonly easyApplyButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox', { name: 'Search by title, skill, or company' });
    this.locationInput = page.getByRole('textbox', { name: 'City, state, or zip code' });
    this.jobCards = page.locator('.job-card-container');
    this.easyApplyButton = page.locator('button.jobs-apply-button');
  }

  async searchJobs(keyword: string, location: string) {
    await this.page.goto(`${config.linkedinUrl}/jobs/`);
    await this.searchInput.fill(keyword);
    await this.locationInput.fill(location);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async applyToJob() {
    if (await this.easyApplyButton.isVisible()) {
      await this.easyApplyButton.click();
      // Further steps would involve handling the Easy Apply modal
      // which can be complex and varies by job.
      console.log('Clicked Easy Apply button.');
    } else {
      console.log('Easy Apply not available for this job.');
    }
  }

  async getJobTitles() {
    return await this.jobCards.locator('.job-card-list__title').allTextContents();
  }
}
