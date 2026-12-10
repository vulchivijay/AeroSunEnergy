import { expect, test, type Page } from '@playwright/test'

test.beforeEach(async ({ context }) => {
  await context.addCookies([
    {
      name: 'locale',
      value: 'en',
      url: 'http://127.0.0.1:3101',
    },
  ])
  await context.addInitScript(() => {
    window.localStorage.setItem('aerosun_cookie_consent', 'declined')
    window.localStorage.setItem('aerosun_lord_ganesha_modal', JSON.stringify({ ts: Date.now() }))
  })
})

async function openHome(page: Page) {
  return page.goto('/', { waitUntil: 'load' })
}

test('renders the home page with its primary heading and SEO metadata', async ({ page }) => {
  const response = await openHome(page)

  expect(response?.status()).toBe(200)
  const homeMain = page.locator('main').first()
  await expect(homeMain).toBeVisible()
  await expect(homeMain.getByRole('heading', { level: 1 }).first()).toBeVisible()
  await expect(page).toHaveTitle(/AeroSun Energy/)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/)
})

test('requires fresh tracking consent after a full page reload', async ({ page }) => {
  await openHome(page)
  await page.evaluate(() => {
    window.localStorage.setItem('aerosun_cookie_consent', 'accepted')
    window.localStorage.setItem('aerosun_test_preserved_data', 'keep')
  })

  await page.reload({ waitUntil: 'load' })

  await expect.poll(() =>
    page.evaluate(() => window.localStorage.getItem('aerosun_cookie_consent')),
  ).toBeNull()
  await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0)
  await expect.poll(() =>
    page.evaluate(() => window.localStorage.getItem('aerosun_test_preserved_data')),
  ).toBe('keep')
  await expect(page.getByRole('complementary', { name: 'Cookie preferences' })).toBeVisible()
})

test('hero carousel advances and returns with its accessible controls', async ({ page }) => {
  await openHome(page)

  const carousel = page.locator('main [role="region"][tabindex="0"]')
  await carousel.hover()
  await expect(carousel).toHaveAttribute('aria-live', 'polite')
  const track = carousel.locator(':scope > div').first()
  const waitForCenteredTrack = () => expect.poll(() =>
    track.evaluate((element) => {
      const containerWidth = element.parentElement?.clientWidth ?? 0
      const translation = new DOMMatrixReadOnly(getComputedStyle(element).transform).m41
      return Math.abs(translation + containerWidth) < 1
    }),
  ).toBe(true)
  await waitForCenteredTrack()

  const activeSlide = carousel.locator('[role="group"][aria-hidden="false"]')

  const initialLabel = await activeSlide.getAttribute('aria-label')
  const initialPosition = Number(initialLabel?.match(/^(\d+) of (\d+)$/)?.[1])
  const totalSlides = Number(initialLabel?.match(/^(\d+) of (\d+)$/)?.[2])
  expect(initialPosition).toBeGreaterThan(0)
  expect(totalSlides).toBeGreaterThan(1)

  await carousel.getByRole('button', { name: 'Next slide' }).click()
  const nextPosition = initialPosition % totalSlides + 1
  await expect(activeSlide).toHaveAttribute('aria-label', `${nextPosition} of ${totalSlides}`)
  await waitForCenteredTrack()
  await carousel.getByRole('button', { name: 'Previous slide' }).click()
  await expect(activeSlide).toHaveAttribute('aria-label', `${initialPosition} of ${totalSlides}`)
  await waitForCenteredTrack()
})

test('keeps key homepage calls to action linked to their intended pages', async ({ page }) => {
  await openHome(page)

  const homeMain = page.locator('main').first()
  await expect(homeMain.locator('a[href="/contact"]').first()).toBeAttached()
  await expect(homeMain.locator('a[href="/solar-calculator"]').first()).toBeAttached()
  await expect(homeMain.locator('a[href="/know-eligibility"]').first()).toBeAttached()
})

test('shows Google search results in the home modal and closes it', async ({ page }) => {
  await openHome(page)
  await page.route('**/api/site-search', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        results: [
          {
            title: 'AeroSun solar solutions',
            link: 'https://aerosunenergy.in/solar-energy',
            snippet: 'Explore solar energy solutions.',
          },
        ],
      }),
    }),
  )

  const searchButton = page.getByRole('button', { name: 'Search site' })
  await searchButton.click()

  const dialog = page.getByRole('dialog', { name: 'Search AeroSun Energy' })
  await expect(dialog).toBeVisible()
  const searchInput = dialog.locator('#home-site-search-query')
  await expect(searchInput).toBeVisible()
  await searchInput.fill('solar')
  await dialog.getByRole('button', { name: 'Search Google' }).click()
  await expect(dialog.getByRole('link', { name: 'AeroSun solar solutions' })).toBeVisible()

  await dialog.getByRole('button', { name: 'Close site search' }).click()
  await expect(dialog).not.toBeVisible()
  await expect(searchButton).toHaveAttribute('aria-expanded', 'false')
})

test('does not overflow horizontally on a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openHome(page)

  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth)

  expect(documentWidth).toBeLessThanOrEqual(viewportWidth)
})
