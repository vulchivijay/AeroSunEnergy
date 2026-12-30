import { expect, test } from '@playwright/test'

test('hydrates the energy report form with the browser language without mismatching SSR', async ({
  context,
  page,
}) => {
  await context.addCookies([
    {
      name: 'locale',
      value: 'en',
      url: 'http://127.0.0.1:3101',
    },
  ])
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'language', {
      configurable: true,
      get: () => 'en-IN',
    })
    window.localStorage.setItem('aerosun_cookie_consent', 'declined')
    window.localStorage.setItem('aerosun_lord_ganesha_modal', JSON.stringify({ ts: Date.now() }))
  })

  const hydrationErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydration|didn't match/i.test(message.text())) {
      hydrationErrors.push(message.text())
    }
  })

  const response = await page.goto('/energy-savings-report')

  expect(response?.status()).toBe(200)
  await expect(page.locator('input[name="browserLanguage"]')).toHaveValue('en-IN')
  expect(hydrationErrors).toEqual([])
})
