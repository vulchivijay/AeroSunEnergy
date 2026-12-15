import { expect, test } from '@playwright/test'

test('shows one comparison table for 3 kW, 5 kW, and 10 kW residential rooftop systems', async ({ page }) => {
  const response = await page.goto('/solar-energy/residential-solar')

  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'Compare 3 kW, 5 kW, and 10 kW systems' })).toBeVisible()

  const comparisonTable = page.getByRole('table', {
    name: 'Comparison of 3 kW, 5 kW, and 10 kW residential rooftop solar systems',
  })
  await expect(comparisonTable).toHaveCount(1)
  await expect(comparisonTable).toContainText('6 × 550 W Waaree DCR TOPCon')
  await expect(comparisonTable).toContainText('10 × 550 W DCR TOPCon')
  await expect(comparisonTable).toContainText('₹4–₹6 lakh')
  await expect(comparisonTable).toContainText('Up to ₹78,000')
  await expect(
    page.getByRole('table', {
      name: /Standard [35] kW residential solar package specifications|AeroSun [35] kW package options|10 kW residential rooftop planning guide/i,
    }),
  ).toHaveCount(0)
  await expect(page.getByText(/recommendation/i)).toHaveCount(0)
})

test('does not render homepage notifications or scheme notices on the residential solar page', async ({ page }) => {
  await page.goto('/solar-energy/residential-solar')

  await expect(page.locator('#site-notification-content')).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })).toHaveCount(0)
})
