import { expect, test } from '@playwright/test'

test('does not show government scheme notices on the contact page', async ({ page }) => {
  const response = await page.goto('/contact')

  expect(response?.status()).toBe(200)
  await expect(page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })).toHaveCount(0)
  await expect(page.getByText(/subsidy|PM Surya Ghar|government scheme/i)).toHaveCount(0)
})
