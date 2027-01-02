import { expect, test } from '@playwright/test'

test('does not show government scheme notices on the contact page', async ({ page }) => {
  const response = await page.goto('/contact')

  expect(response?.status()).toBe(200)
  await expect(page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })).toHaveCount(0)
  await expect(page.getByText(/subsidy|PM Surya Ghar|government scheme/i)).toHaveCount(0)
})

test('preflights contact submissions and keeps the existing endpoint', async ({ page }) => {
  const submittedUrls: string[] = []
  await page.route('**/api/contact-submissions', async (route) => {
    submittedUrls.push(route.request().url())
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ referenceCode: 'TEST-REFERENCE' }),
    })
  })

  await page.goto('/contact')
  const form = page.locator('form').filter({ has: page.locator('input[name="fullName"]') })
  await form.locator('input[name="fullName"]').fill('AeroSun Test')
  await form.locator('input[name="phone"]').fill('1234567890')
  await form.locator('input[name="townCity"]').fill('Test City')
  await form.locator('select[name="state"]').selectOption({ index: 1 })
  await form.locator('button[type="submit"]').click()
  await expect(page.getByRole('alert')).toBeVisible()
  expect(submittedUrls).toHaveLength(0)

  await form.locator('input[name="phone"]').fill('+919876543210')
  await form.locator('button[type="submit"]').click()

  await expect.poll(() => submittedUrls).toHaveLength(1)
  expect(submittedUrls[0]).toContain('/api/contact-submissions')
})
