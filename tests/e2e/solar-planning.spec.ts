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
    const response = await page.goto('/know-eligibility')

    expect(response?.status()).toBe(200)
    await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText(heading)
  }
})
