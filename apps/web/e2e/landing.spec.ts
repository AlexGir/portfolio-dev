import { expect, test } from '@playwright/test';

test.describe('portfolio landing', () => {
  test('shows the hero and all main sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    for (const name of [
      'En deux paragraphes',
      'Compétences',
      'Expériences',
      'Projets',
      'Recommandations',
      'Questions, réponses',
      'Contact',
    ]) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
    }
  });

  test('primary CTA jumps to the contact section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Me contacter' }).first().click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Contact' })).toBeInViewport();
  });

  test('the secondary CTA jumps to the projects section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Voir les projets' }).click();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Projets' })).toBeInViewport();
  });

  test('theme toggle switches to dark mode', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    await page
      .getByRole('button', { name: /Activer le thème sombre/ })
      .first()
      .click();
    await expect(html).toHaveClass(/dark/);
  });

  test('keeps contact reachable from the header at any scroll position', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Navigation principale' }).scrollIntoViewIfNeeded();
    const cta = page
      .getByRole('navigation', { name: 'Navigation principale' })
      .getByRole('link', { name: 'Me contacter' });
    await expect(cta).toHaveAttribute('href', '/#contact');
  });

  test('cross-links the product design portfolio', async ({ page }) => {
    await page.goto('/');
    const other = page.getByRole('link', { name: /Portfolio product design/ }).first();
    await expect(other).toHaveAttribute('href', 'https://alexandregiraud.tech');
  });

  test('FAQ answers are in the page before anything is clicked', async ({ page }) => {
    // The <details> markup is what makes this true, and it is the reason the
    // section is not a JavaScript accordion: the text is indexable.
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 2, name: 'Questions, réponses' }),
    ).toBeVisible();
    // Scoped to the section: the hero also says "Disponible dès à présent",
    // and an unscoped match would pass without the FAQ rendering at all.
    await expect(
      page.locator('#faq').getByText('Disponible dès à présent', { exact: false }).first(),
    ).toBeAttached();
  });

  test('has no obvious accessibility landmarks missing', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();
  });
});
