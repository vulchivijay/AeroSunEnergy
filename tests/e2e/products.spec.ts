import { expect, test } from '@playwright/test'

test('keeps the Coming Soon design and adds the full-width catalogue hero above it', async ({
  page,
}) => {
  const response = await page.goto('/products')

  expect(response?.status()).toBe(200)
  const main = page.locator('main')
  const productHero = main.locator(':scope > header')
  await expect(productHero).toHaveCount(1)
  await expect(productHero.getByRole('heading', { level: 2 })).toHaveText(
    'Solar & Renewable Energy Solutions',
  )
  await expect(
    productHero.getByText(
      'Energy requirements differ for every home, farm and business. We aim to provide customised renewable-energy solutions designed around electricity consumption, site conditions, available resources and customer requirements, with a portfolio focused on solar, wind-energy development, battery storage and integrated renewable-energy systems.',
      { exact: true },
    ),
  ).toBeVisible()
  await expect(productHero.locator('img')).toHaveAttribute(
    'src',
    /aerosun_energy_smart_solar_innovations/,
  )
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Coming Soon')

  const [heroWidth, viewportWidth] = await page.evaluate(() => [
    document.querySelector('main > header')?.getBoundingClientRect().width ?? 0,
    document.documentElement.clientWidth,
  ])
  expect(heroWidth).toBe(viewportWidth)
})
