import { expect, test } from '@playwright/test'

test('shows localized scheme notices on the contact page without the homepage notification bar', async ({
  page,
}) => {
  const response = await page.goto('/contact')

  expect(response?.status()).toBe(200)
  await expect(page.locator('#site-notification-content')).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })).toBeVisible()
  await expect(page.getByRole('note')).toHaveCount(2)
})
