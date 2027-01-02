import { expect, test } from '@playwright/test'

test('renders source subsidy content on the solar project planning pages', async ({ page }) => {
  let response = await page.goto('/solar-project-planning')
  expect(response?.status()).toBe(200)
  await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText(
    'Plan a solar project with an integrated energy partner',
  )
  await expect(
    page.getByText(
      /AeroSun Energy brings together renewable-energy manufacturing and component sourcing/,
    ),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Check current rules before making a decision' }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: 'Read the scheme timeline' })).toHaveAttribute(
    'href',
    '/solar-project-planning/pm-surya-ghar',
  )
  await expect(page.getByRole('link', { name: 'Compare state-wise subsidies' })).toHaveAttribute(
    'href',
    '/solar-project-planning/statewise-subsidy',
  )

  response = await page.goto('/solar-project-planning/pm-surya-ghar')
  expect(response?.status()).toBe(200)
  await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText(
    'PM Surya Ghar: vendor and customer timelines',
  )
  await expect(page.getByRole('heading', { name: /Reported timeline changes/ })).toBeVisible()

  response = await page.goto('/solar-project-planning/statewise-subsidy')
  expect(response?.status()).toBe(200)
  await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText(
    'State-wise Solar Subsidy Limits',
  )
  await expect(
    page.getByRole('heading', { name: /Central subsidy limits by solar capacity/ }),
  ).toBeVisible()
  await expect(page.locator('main a[target="_blank"]')).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'PM Surya Ghar national portal' })).toHaveAttribute(
    'href',
    'https://pmsuryaghar.gov.in/',
  )
})

test('keeps scheme content off the separate feasibility and budgeting pages', async ({ page }) => {
  for (const route of ['/site-feasibility', '/project-budgeting']) {
    const response = await page.goto(route)

    expect(response?.status()).toBe(200)
    await expect(page.locator('main').getByRole('heading', { level: 1 })).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Request a project consultation' }).first(),
    ).toBeVisible()
    await expect(page.getByText(/subsidy|PM Surya Ghar|government scheme/i)).toHaveCount(0)
  }
})

test('redirects retired planning URLs to their canonical routes', async ({ page }) => {
  const redirects = [
    { source: '/finance', destination: '/project-budgeting' },
    { source: '/know-eligibility', destination: '/site-feasibility' },
    { source: '/subsidy', destination: '/solar-project-planning' },
    {
      source: '/subsidy/pm-surya-ghar',
      destination: '/solar-project-planning/pm-surya-ghar',
    },
    {
      source: '/subsidy/statewise-subsidy',
      destination: '/solar-project-planning/statewise-subsidy',
    },
    { source: '/cancellation', destination: '/cancellation-refund' },
  ]

  for (const { source, destination } of redirects) {
    const response = await page.goto(source)

    expect(response?.status()).toBe(200)
    expect(new URL(page.url()).pathname).toBe(destination)
  }
})

test('renders the cancellation and refund policy at its renamed route', async ({ page }) => {
  const response = await page.goto('/cancellation-refund')

  expect(response?.status()).toBe(200)
  await expect(page.locator('main').getByRole('heading', { level: 1 })).toBeVisible()
})

test('renders replacement planning copy correctly in every supported locale', async ({
  context,
  page,
}) => {
  const localizedHeadings = [
    { locale: 'hi', heading: 'जांचें कि आपकी साइट सौर स्थापना के लिए तैयार है' },
    { locale: 'kn', heading: 'ನಿಮ್ಮ ಸ್ಥಳ ಸೌರ ಅಳವಡಿಕೆಗೆ ಸಿದ್ಧವಿದೆಯೇ ಪರಿಶೀಲಿಸಿ' },
    { locale: 'ml', heading: 'സൗരസ്ഥാപനത്തിന് നിങ്ങളുടെ സ്ഥലം തയ്യാറാണോ പരിശോധിക്കൂ' },
    { locale: 'ta', heading: 'சூரிய நிறுவலுக்கு உங்கள் தளம் தயாரா என மதிப்பிடுங்கள்' },
    { locale: 'te', heading: 'సౌర స్థాపనకు మీ సైట్ సిద్ధంగా ఉందో అంచనా వేయండి' },
  ]

  for (const { locale, heading } of localizedHeadings) {
    await context.addCookies([
      {
        name: 'locale',
        value: locale,
        url: 'http://localhost:3000',
      },
    ])
    const response = await page.goto('/site-feasibility')

    expect(response?.status()).toBe(200)
    await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText(heading)
  }
})
