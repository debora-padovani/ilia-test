import { test, expect } from '@playwright/test';

test.describe('Star Wars Planets Explorer - E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display planets list on homepage', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle(/Home - Planets Explorer/i);

    const alderaan = page.getByRole('heading', { name: /Alderaan/i });
    await expect(alderaan).toBeVisible();
  });

  test('should filter planets by name', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const searchInput = page.getByRole('searchbox', { name: /Search planets by name/i });
    await expect(searchInput).toBeVisible();

    await searchInput.fill('Tatooine');

    await page.waitForTimeout(600);

    const tatoine = page.getByRole('heading', { name: /Tatooine/i });
    await expect(tatoine).toBeVisible();

    const planetCards = page.getByRole('article');
    await expect(planetCards).toHaveCount(1);
  });

  test('should navigate to planet details page', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    // Click on Alderaan which is on the first page
    const alderaanLink = page.getByRole('link', { name: /View details for Alderaan/i });
    await expect(alderaanLink).toBeVisible();
    await alderaanLink.click();

    await page.waitForURL(/\/planets\/2$/);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/planets\/2$/);

    const heading = page.getByRole('heading', { name: /Alderaan/i, level: 1 });
    await expect(heading).toBeVisible();

  });

  test('should navigate between pages using pagination', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const pagination = page.locator('nav[aria-label*="Pagination"]');
    await expect(pagination).toBeVisible();

    const prevButton = page.getByRole('button', { name: /Go to previous page/i });
    await expect(prevButton).toBeDisabled();

    const nextButton = page.getByRole('button', { name: /Go to next page/i });
    await expect(nextButton).toBeEnabled();
    await nextButton.click();

    await page.waitForTimeout(500);

    const page2Button = page.getByRole('button', { name: /Go to page 2/i });
    await expect(page2Button).toHaveAttribute('aria-current', 'page');

    await expect(prevButton).toBeEnabled();

    const page3Button = page.getByRole('button', { name: /Go to page 3/i });
    await page3Button.click();

    await page.waitForTimeout(500);

    await expect(page3Button).toHaveAttribute('aria-current', 'page');
  });

  test('should handle back navigation from planet details', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    // Click on Alderaan which is on the first page
    const alderaanLink = page.getByRole('link', { name: /View details for Alderaan/i });
    await alderaanLink.click();

    await page.waitForURL(/\/planets\/2$/);
    await page.waitForLoadState('networkidle');

    await page.goBack();

    await page.waitForURL('http://localhost:3000');
    await page.waitForLoadState('networkidle');

    const header = page.getByRole('heading', { name: /Alderaan/i });
    await expect(header).toBeVisible();
  });

  test('should show "no planets found" message for invalid search', async ({ page }) => {
    await page.waitForLoadState('networkidle');

    const searchInput = page.getByRole('searchbox', { name: /Search planets by name/i });
    await expect(searchInput).toBeVisible();

    await searchInput.fill('XYZ123InvalidPlanet');
    await page.waitForTimeout(600);

    const noResultsMessage = page.getByText(/No planets found matching/i);
    await expect(noResultsMessage).toBeVisible();
    await expect(noResultsMessage).toContainText('XYZ123InvalidPlanet');

    const planetCards = page.getByRole('article');
    await expect(planetCards).toHaveCount(0);

    const pagination = page.locator('nav[aria-label*="Pagination"]');
    await expect(pagination).not.toBeVisible();
  });
});
