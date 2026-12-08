import { expect, test } from '@playwright/test';

test.describe('case studies', () => {
  test('the work index lists every project and links to its case study', async ({ page }) => {
    await page.goto('/work');
    await expect(page.getByRole('heading', { level: 1, name: 'Projets' })).toBeVisible();

    const links = page.getByRole('link', { name: /Lire l'étude de cas/ });
    await expect(links).toHaveCount(4);
  });

  test('a homepage project row opens its full case study', async ({ page }) => {
    // The one-page layout labels these "Étude de cas"; the /work index keeps
    // the longer "Lire l'étude de cas" of the cards, hence two labels.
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

  test('case study navigation links to another project', async ({ page }) => {
    await page.goto('/work/skales-refonte-plateforme');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Refondre une plateforme');

    await page
      .getByRole('navigation', { name: 'Autres projets' })
      .getByRole('link')
      .first()
      .click();
    await expect(page).toHaveURL(/\/work\/.+/);
    await expect(page).not.toHaveURL(/\/work\/skales-refonte-plateforme$/);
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
