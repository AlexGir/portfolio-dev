import { expect, test } from '@playwright/test';

test.describe('case studies', () => {
  test('a homepage project row opens its full case study', async ({ page }) => {
    // There is no /work index: the home page is the index, and only the two
    // projects whose code is mine have a case study behind them.
    await page.goto('/');
    await page
      .getByRole('link', { name: /^Étude de cas/ })
      .first()
      .click();

    await expect(page).toHaveURL(/\/work\/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Headings, not free text: the narrative copy legitimately repeats these words.
    for (const name of ['Stack technique', 'Le problème', 'La solution', 'Résultats']) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
    }
  });

  test('case study navigation links to the other study', async ({ page }) => {
    await page.goto('/work/monorepo-en-production');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Un monorepo en production',
    );

    await page
      .getByRole('navigation', { name: 'Autres études de cas' })
      .getByRole('link')
      .first()
      .click();
    await expect(page).toHaveURL(/\/work\/.+/);
    await expect(page).not.toHaveURL(/\/work\/monorepo-en-production$/);
  });

  test('a case study goes back to the one page', async ({ page }) => {
    await page.goto('/work/monorepo-en-production');
    await expect(page.getByRole('link', { name: /Retour aux projets/ })).toHaveAttribute(
      'href',
      '/#work',
    );
  });

  test('the retired /work index is gone', async ({ page }) => {
    const response = await page.goto('/work');
    expect(response?.status()).toBe(404);
  });

  test('a public project links its repository', async ({ page }) => {
    await page.goto('/work/monorepo-en-production');
    const repo = page.getByRole('link', { name: /Code sur GitHub/ });
    await expect(repo).toHaveAttribute('href', 'https://github.com/AlexGir/portfolio-platform');
  });

  test('a project with no public code says why instead of going silent', async ({ page }) => {
    await page.goto('/work/lecteur-livres-audio');
    await expect(page.getByText(/Le code n'est pas public/)).toBeVisible();
  });

  test('a case study shows a real source excerpt with its filename', async ({ page }) => {
    await page.goto('/work/monorepo-en-production');

    const sample = page.locator('figure.code-sample').first();
    await expect(sample).toBeVisible();
    await expect(sample.locator('pre')).toContainText('hashRefreshToken');
    await expect(sample.getByText(/refresh-token\.ts/)).toBeVisible();
  });

  test('an unknown project slug renders the 404 page', async ({ page }) => {
    const response = await page.goto('/work/does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByText('Page introuvable')).toBeVisible();
  });
});
