import { expect, test } from '@playwright/test';

test('the footer and privacy notice work on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start making', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Hello, RGB LED', exact: true })).toBeVisible();

  const footer = page.getByRole('navigation', { name: 'Footer links' });
  await expect(footer.getByRole('link')).toHaveCount(2);
  await expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/socks5-sniffer');
  await footer.getByRole('link', { name: 'Privacy' }).click();
  await expect(page).toHaveURL(/\/privacy\.html$/);
  await expect(page.getByRole('heading', { name: 'Privacy at picklePi' })).toBeVisible();
  await expect(page.getByRole('link', { name: /GitHub/i })).toHaveAttribute('href', 'https://github.com/socks5-sniffer');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Privacy at picklePi' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to picklePi' }).click();
  await expect(page.getByRole('button', { name: 'Continue your build' })).toBeVisible();
});
