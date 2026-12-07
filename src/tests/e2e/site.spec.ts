import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { services } from '../../content/services';
import { programmes } from '../../content/programmes';
const routes = [
  '/',
  '/about',
  '/founder',
  '/services',
  '/programmes',
  '/training',
  '/insights',
  '/events',
  '/contact',
  '/book-consultation',
  '/programme-application',
  '/privacy',
  '/terms',
  '/accessibility',
  ...services.map((item) => `/services/${item.slug}`),
  ...programmes.map((item) => `/programmes/${item.slug}`),
];
for (const route of routes)
  test(`direct navigation and refresh: ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/JASEL COMPANY/);
    await page.reload();
    expect(errors).toEqual([]);
  });
test('company profile navigation, brochure download and enquiry answers', async ({
  page,
  request,
}) => {
  await page.goto('/about');
  await page
    .getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: 'Our direction' })
    .click();
  await expect(page).toHaveURL(/#direction$/);
  await expect(
    page.getByRole('heading', { name: 'A focused first year.' }),
  ).toBeInViewport();
  await expect(
    page.getByText('they are not a calendar of confirmed launches', {
      exact: false,
    }),
  ).toBeVisible();
  const brochure = await request.get('/documents/jasel-company-profile.pdf');
  expect(brochure.status()).toBe(200);
  expect(brochure.headers()['content-type']).toContain('application/pdf');
  expect((await brochure.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await page.goto('/contact');
  const answer = page
    .locator('details')
    .filter({ hasText: 'How are scope, fees and timing agreed?' });
  await answer.locator('summary').click();
  await expect(answer).toHaveAttribute('open', '');
  await expect(
    answer.getByText(
      'Scope, deliverables, fees and timelines are agreed before work starts.',
      { exact: false },
    ),
  ).toBeVisible();
});

test('unknown content returns real 404', async ({ page }) => {
  for (const path of [
    '/missing',
    '/services/fake',
    '/programmes/fake',
    '/insights/fake',
    '/events/fake',
  ]) {
    expect((await page.goto(path))?.status()).toBe(404);
  }
});
test('desktop navigation and programme application selection', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Main navigation', exact: true })
    .getByRole('link', { name: 'Services', exact: true })
    .click();
  await expect(page).toHaveURL(/\/services$/, { timeout: 30_000 });
  await page
    .getByRole('main')
    .getByRole('link')
    .filter({ hasText: 'Business Consulting and Advisory' })
    .click();
  await expect(page).toHaveURL(/business-consulting/, { timeout: 30_000 });
  await page.goto('/programmes/startup-to-success');
  await page.getByRole('link', { name: 'Enquire about applications' }).click();
  await expect(page).toHaveURL(
    /\/programme-application\?programme=startup-to-success$/,
    { timeout: 30_000 },
  );
  await expect(page.getByLabel('Selected programme *')).toHaveValue(
    'startup-to-success',
  );
  await expect(
    page.getByRole('button', { name: 'Submit application' }),
  ).toBeDisabled();
});
test('mobile dialog keyboard support and restored focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menu).toBeFocused();
  await page.setViewportSize({ width: 768, height: 900 });
  await menu.click();
  await page.mouse.click(40, 200);
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menu).toBeFocused();
  await page.setViewportSize({ width: 375, height: 812 });
  await menu.click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('catalogue search, category filters and empty-state recovery', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/services');
  const services = page.locator('.service-index > .index-row');
  await expect(services).toHaveCount(6);
  await page.screenshot({
    path: 'test-results/services-explorer.png',
    fullPage: true,
  });
  await page
    .getByRole('button', { name: 'Marketing & sales', exact: true })
    .click();
  await expect(services).toHaveCount(2);
  await expect(
    page.getByRole('button', { name: 'Marketing & sales', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page
    .getByRole('searchbox', { name: 'Search services' })
    .fill(' BRANDING ');
  await expect(services).toHaveCount(1);
  await expect(services.first()).toContainText('Digital Marketing');
  await expect(page.getByRole('status')).toContainText(
    'Showing 1 of 6 services',
  );
  await page
    .getByRole('searchbox', { name: 'Search services' })
    .fill('zz-no-such-service');
  await expect(services).toHaveCount(0);
  await expect(
    page.getByRole('heading', { name: 'No matching services' }),
  ).toBeVisible();
  await page
    .getByRole('button', { name: 'Show all services', exact: true })
    .click();
  await expect(services).toHaveCount(6);
  await expect(page.getByRole('searchbox')).toHaveValue('');

  await page.goto('/programmes');
  const programmes = page.locator('.programme-index > article');
  await expect(programmes).toHaveCount(5);
  await page.locator('.programme-cover img').scrollIntoViewIfNeeded();
  await expect(page.locator('.programme-cover img')).not.toHaveJSProperty(
    'naturalWidth',
    0,
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({
    path: 'test-results/programmes-explorer.png',
    fullPage: true,
  });
  await page.getByRole('button', { name: 'Starting out', exact: true }).click();
  await expect(programmes).toHaveCount(2);
  await page
    .getByRole('searchbox', { name: 'Search programmes' })
    .fill('startup');
  await expect(programmes).toHaveCount(1);
  await expect(programmes.first()).toContainText('Startup to Success');
  await expect(programmes.first()).toContainText('Intake to be confirmed');
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(programmes).toHaveCount(5);
});

test('programme availability selector retains context in an enquiry', async ({
  page,
}) => {
  await page.goto('/programme-application');
  await page
    .getByLabel('Choose a programme', { exact: true })
    .selectOption('startup-to-success');
  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect(page).toHaveURL(/programme=startup-to-success/);
  await expect(page.getByLabel('Selected programme *')).toHaveValue(
    'startup-to-success',
  );
  await expect(
    page.getByRole('button', { name: 'Submit application' }),
  ).toBeDisabled();
  await page.getByRole('link', { name: 'Enquire with JASEL' }).click();
  await expect(page).toHaveURL(/\/contact\?programme=startup-to-success$/, {
    timeout: 30_000,
  });
  await expect(page.getByLabel('Subject *')).toHaveValue(
    'Programme enquiry: JASEL Startup to Success',
  );
  const message = 'We would like to discuss the next programme.';
  await page.getByLabel('Your message *').fill(message);
  await expect(
    page.getByText(`${message.length} / 5000 characters`, { exact: true }),
  ).toBeVisible();
  await page
    .getByRole('main')
    .getByRole('button', { name: 'Send request' })
    .click();
  await expect(page.getByRole('main').getByRole('checkbox')).toHaveAttribute(
    'aria-describedby',
    'contact-consent-error',
  );
  await expect(page.locator('#contact-consent-error')).toContainText(
    'privacy notice',
  );
});

test('detail section links, FAQ disclosure and back-to-top focus', async ({
  page,
}) => {
  await page.goto('/services/business-consulting');
  await page
    .getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: 'Questions', exact: false })
    .click();
  await expect(page).toHaveURL(/#questions$/);
  await page.locator('#questions summary').first().click();
  await expect(page.locator('#questions details').first()).toHaveAttribute(
    'open',
    '',
  );
  await page.getByRole('button', { name: 'Back to top', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await expect(page.locator('#site-top')).toBeFocused();
});

test('section indicator follows scrolling and FAQ controls work from the keyboard', async ({
  page,
}) => {
  await page.goto('/services/business-consulting');
  const navigation = page.getByRole('navigation', { name: 'On this page' });
  await navigation.getByRole('link', { name: 'Your priorities' }).click();
  await expect(
    navigation.getByRole('link', { name: 'Your priorities' }),
  ).toHaveAttribute('aria-current', 'location');
  await page
    .locator('#support')
    .evaluate((element) =>
      element.scrollIntoView({ block: 'start', behavior: 'instant' }),
    );
  await expect(
    navigation.getByRole('link', { name: 'Our support' }),
  ).toHaveAttribute('aria-current', 'location');
  await expect(navigation.locator('[aria-current="location"]')).toHaveCount(1);
  const summary = page.locator('#questions summary').first();
  const disclosure = page.locator('#questions details').first();
  await summary.focus();
  await summary.press('Enter');
  await expect(disclosure).toHaveAttribute('open', '');
  await summary.press('Space');
  await expect(disclosure).not.toHaveAttribute('open', '');
  await page.setViewportSize({ width: 375, height: 900 });
  await navigation.getByRole('link', { name: 'Your priorities' }).click();
  await expect(
    navigation.getByRole('link', { name: 'Your priorities' }),
  ).toHaveAttribute('aria-current', 'location');
  await page.goto('/about');
  await page
    .getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: 'Business areas' })
    .click();
  await expect(
    page
      .getByRole('navigation', { name: 'On this page' })
      .getByRole('link', { name: 'Business areas' }),
  ).toHaveAttribute('aria-current', 'location');
});
test('contact and consultation form validation and unavailable state', async ({
  page,
}) => {
  await page.goto('/contact');
  await page
    .getByRole('main')
    .getByRole('button', { name: 'Send request' })
    .click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText(
    'review',
  );
  await page.getByLabel('Full name *').fill('Jane Doe');
  await page
    .getByRole('main')
    .getByLabel('Email address *')
    .fill('jane@example.com');
  await page.getByLabel('Subject *').fill('Business enquiry');
  await page
    .getByLabel('Your message *')
    .fill('Please help with our business strategy.');
  await page.getByRole('main').getByRole('checkbox').check();
  const storedResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith('/api/contact') &&
      response.request().method() === 'POST',
    { timeout: 30_000 },
  );
  await page
    .getByRole('main')
    .getByRole('button', { name: 'Send request' })
    .click();
  expect((await storedResponse).status()).toBe(503);
  await expect(page.getByRole('main').getByRole('alert')).toContainText(
    'unavailable',
  );
  await expect(page.getByLabel('Full name *')).toHaveValue('Jane Doe');
  await page.goto('/book-consultation');
  await page
    .getByRole('main')
    .getByRole('button', { name: 'Send request' })
    .click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText(
    'review',
  );
});
test('newsletter availability and server validation', async ({
  page,
  request,
}) => {
  await page.goto('/');
  await expect(
    page
      .getByRole('contentinfo')
      .getByRole('button', { name: 'Request updates' }),
  ).toHaveCount(0);
  await expect(
    page.getByText('Newsletter subscriptions are not available yet.', {
      exact: false,
    }),
  ).toBeVisible();
  const invalid = await request.post('/api/newsletter', {
    headers: { Origin: new URL(page.url()).origin },
    data: { email: 'invalid', consent: true, website: '' },
  });
  expect(invalid.status()).toBe(422);
  const unavailable = await request.post('/api/newsletter', {
    headers: { Origin: new URL(page.url()).origin },
    data: { email: 'a@example.com', consent: true, website: '' },
  });
  expect(unavailable.status()).toBe(503);
});
for (const width of [320, 375, 430, 768, 1024, 1280, 1440])
  test(`responsive layouts at ${width}px`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        route,
      ).toBe(true);
      if (route === '/' && [320, 375, 768, 1440].includes(width)) {
        await page.evaluate(() => document.fonts.ready);
        for (const image of await page.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect(image).toHaveJSProperty('complete', true);
          await expect(image).not.toHaveJSProperty('naturalWidth', 0);
        }
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: 'instant' }),
        );
        await page.screenshot({
          path: `test-results/home-${width}.png`,
          fullPage: true,
        });
      }
    }
  });
test('no broken internal links or images', async ({ page, request }) => {
  test.setTimeout(180_000);
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('href')!),
      ))
      links.add(href);
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty('complete', true);
      await expect(image).not.toHaveJSProperty('naturalWidth', 0);
    }
  }
  for (const link of links) {
    expect((await request.get(link)).status(), link).toBe(200);
  }
});
test('keyboard skip link and accessibility checks', async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of [
    '/',
    '/about',
    '/founder',
    '/services',
    '/programmes',
    '/programmes/startup-to-success',
    '/training',
    '/contact',
    '/book-consultation',
    '/programme-application',
  ]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  }
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to main content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});
