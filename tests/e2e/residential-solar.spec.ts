import { expect, test } from '@playwright/test'

test('shows one comparison table for 3 kW, 5 kW, and 10 kW residential rooftop systems', async ({
  page,
}) => {
  const response = await page.goto('/solar-energy/residential-solar')

  expect(response?.status()).toBe(200)
  await expect(
    page.getByRole('heading', { name: 'Compare 3 kW, 5 kW, and 10 kW systems' }),
  ).toBeVisible()

  const comparisonTable = page.getByRole('table', {
    name: 'Comparison of 3 kW, 5 kW, and 10 kW residential rooftop solar systems',
  })
  await expect(comparisonTable).toHaveCount(1)
  await expect(comparisonTable).toContainText('6 × 550 W DCR TOPCon modules')
  await expect(comparisonTable).toContainText('10 × 550 W DCR TOPCon')
  await expect(comparisonTable).toContainText('₹4–₹6 lakh')
  await expect(comparisonTable).toContainText('Confirmed after a roof and electrical survey')
  await expect(page.getByText(/subsidy|PM Surya Ghar/i)).toHaveCount(0)
  await expect(
    page.getByRole('table', {
      name: /Standard [35] kW residential solar package specifications|AeroSun [35] kW package options|10 kW residential rooftop planning guide/i,
    }),
  ).toHaveCount(0)
  await expect(page.getByText(/recommendation/i)).toHaveCount(0)
})

test('does not render government scheme information on the residential solar page', async ({
  page,
}) => {
  await page.goto('/solar-energy/residential-solar')

  await expect(page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })).toHaveCount(0)
  await expect(page.getByText(/subsidy|PM Surya Ghar/i)).toHaveCount(0)
})

test('uses solar-focused hero images across solar-energy solution pages', async ({ page }) => {
  const solarPages = [
    { route: 'residential-solar', image: '/images/slider/slider-1.webp' },
    { route: 'commercial-solar', image: '/images/slider/slider-3.webp' },
    { route: 'industrial-solar', image: '/images/slider/slider-5.webp' },
    { route: 'solar-battery-storage', image: '/images/slider/slider-3.webp' },
    { route: 'solar-water-pumps', image: '/images/slider/slider-4.webp' },
    { route: 'solar-wind-hybrid', image: '/images/slider/slider-2.webp' },
    { route: 'microgrid-solutions', image: '/images/slider/slider-20.webp' },
  ]

  for (const { route, image } of solarPages) {
    const response = await page.goto(`/solar-energy/${route}`)
    expect(response?.status()).toBe(200)
    await expect(page.locator('main header img').first()).toHaveAttribute(
      'src',
      new RegExp(encodeURIComponent(image)),
    )
  }
})
