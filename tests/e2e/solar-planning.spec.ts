import { expect, test } from '@playwright/test'

test('former scheme URLs render solar planning pages without scheme copy', async ({ page }) => {
  const routes = [
    '/subsidy',
    '/subsidy/pm-surya-ghar',
    '/subsidy/statewise-subsidy',
    '/know-eligibility',
    '/finance',
  ]

  for (const route of routes) {
    const response = await page.goto(route)

    expect(response?.status()).toBe(200)
    await expect(page.locator('main').getByRole('heading', { level: 1 })).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Request a project consultation' }).first(),
    ).toBeVisible()
    await expect(page.getByText(/subsidy|PM Surya Ghar|government scheme/i)).toHaveCount(0)
  }
})
