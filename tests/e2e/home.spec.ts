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

test('shows scheme allocation and installation deadline notices', async ({ page }) => {
  await openHome(page)

  const noticeRegion = page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })
  const notices = noticeRegion.getByRole('note')
  await expect(noticeRegion.getByText('Updates')).toBeVisible()
  await expect(notices.nth(0).locator('p')).toBeVisible()
  await expect(notices.nth(1).locator('p')).toBeVisible()
  await expect(notices).toHaveCount(2)
  await expect(notices.nth(0)).toContainText(
    'Please be informed that the PM Solar Subsidy Scheme has a maximum allocation limit of 1 Crore applications for the financial year 2026–2027. As per the current information, this application limit has already been reached.',
  )
  await expect(notices.nth(0).locator('strong')).toHaveText('1 Crore applications for the financial year 2026–2027')
  await expect(notices.nth(1)).toContainText(
    'Furthermore, applications for which solar installations are not completed within 45 days may be cancelled, and the allocated opportunity may be reassigned to other eligible applicants, subject to the applicable scheme guidelines.',
  )
  await expect(notices.nth(1).locator('strong')).toHaveText('45 days')

  const collapseButton = noticeRegion.getByRole('button', { name: 'Collapse notice' })
  await expect(noticeRegion.getByRole('button')).toHaveCount(1)
  await expect(collapseButton).toHaveAttribute('aria-expanded', 'true')
  await collapseButton.click()
  const expandButton = noticeRegion.getByRole('button', { name: 'Expand notice' })
  await expect(expandButton).toHaveAttribute(
    'aria-expanded',
    'false',
  )
  await expect(notices.nth(0).locator('p')).not.toBeVisible()
  await expect(notices.nth(1).locator('p')).not.toBeVisible()
  await expandButton.click()
  await expect(notices.nth(0).locator('p')).toBeVisible()
  await expect(notices.nth(1).locator('p')).toBeVisible()
})

test('submits homepage eligibility details and opens WhatsApp with a prefilled message', async ({ page, context }) => {
  await openHome(page)
  await page.route('**/api/contact-submissions', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ referenceCode: 'TEST-123' }),
    }),
  )
  await context.route('https://wa.me/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: 'WhatsApp message draft' }),
  )

  await page.getByLabel('Name').fill('Test Applicant')
  await page.getByLabel('WhatsApp number').fill('9876543210')
  await page.getByLabel('City').fill('Tirupati')
  await page.getByLabel('PIN code').fill('517501')

  const submissionPromise = page.waitForRequest((request) =>
    request.url().endsWith('/api/contact-submissions') && request.method() === 'POST',
  )
  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('button', { name: 'Request eligibility check' }).click()
  const submission = await submissionPromise
  expect(submission.postDataJSON()).toMatchObject({
    fullName: 'Test Applicant',
    phone: '9876543210',
    townCity: 'Tirupati',
    pinCode: '517501',
  })
  const popup = await popupPromise
  await expect(popup).toHaveURL(/^https:\/\/wa\.me\/\d+\?text=/)

  const message = new URL(popup.url()).searchParams.get('text') ?? ''
  expect(message).toContain('Test Applicant')
  expect(message).toContain('9876543210')
  expect(message).toContain('Tirupati')
  expect(message).toContain('517501')
})

test('automatically collapses scheme notices one minute after notifications initialize', async ({ page }) => {
  await page.clock.install()
  await openHome(page)

  const notificationToggle = page.getByRole('button', { name: 'Hide notification' })
  await expect(notificationToggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#site-notification-content')).toBeVisible()
  const noticeRegion = page.getByRole('region', { name: 'PM Solar Subsidy Scheme notices' })
  const collapseButton = noticeRegion.getByRole('button', { name: 'Collapse notice' })
  const expandButton = noticeRegion.getByRole('button', { name: 'Expand notice' })
  await expect(collapseButton).toHaveAttribute('aria-expanded', 'true')

  await notificationToggle.click()
  const showNotificationToggle = page.getByRole('button', { name: 'Show notification' })
  await expect(showNotificationToggle).toHaveAttribute('aria-expanded', 'false')
  await showNotificationToggle.click()
  await expect(notificationToggle).toHaveAttribute('aria-expanded', 'true')

  await collapseButton.click()
  await expect(expandButton).toHaveAttribute('aria-expanded', 'false')
  await expandButton.click()
  await expect(collapseButton).toHaveAttribute('aria-expanded', 'true')
  await page.clock.fastForward(59_000)
  await expect(notificationToggle).toHaveAttribute('aria-expanded', 'true')
  await expect(collapseButton).toHaveAttribute('aria-expanded', 'true')

  await page.clock.fastForward(1_000)

  await expect(showNotificationToggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#site-notification-content')).not.toBeVisible()
  await expect(expandButton).toHaveAttribute('aria-expanded', 'false')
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
