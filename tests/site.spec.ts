import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('content and estimate form exist in initial HTML, with page-specific SEO', async ({ request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain('Drywall &amp; interior walls');
  expect(html).toContain('data-netlify="true"');
  expect(html).toContain('name="form-name" value="project-inquiry"');
  expect(html).toContain('application/ld+json');
  expect(html).toContain('Serving Newmarket, Ontario.');
  expect(html).toContain('Drywall Contractor in Newmarket, Ontario | Acadia Drywall');
  expect(html).toContain('"areaServed":"Newmarket, Ontario"');
  expect(html).toContain('https://acadiadrywall.ca/');
  const privacy = await (await request.get('/privacy/')).text();
  expect(privacy).toContain('<title>Privacy Policy | Acadia Drywall</title>');
  const thanks = await (await request.get('/thank-you/')).text();
  expect(thanks).toContain('noindex, follow');
  expect((await (await request.get('/sitemap.xml')).text())).toContain('<loc>https://acadiadrywall.ca/</loc>');
});

test('portfolio filters, expands, opens a photo and returns keyboard focus', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const group = page.getByRole('group', { name: 'Filter projects by category' });
  await group.getByRole('button', { name: 'Residential', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(4);
  const project = page.locator('.project-card').first();
  await project.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('.dialog-controls')).toContainText('2 / 5');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(project).toBeFocused();
  await page.getByRole('button', { name: 'View all 5 projects' }).click();
  await expect(page.locator('.project-card')).toHaveCount(5);
  await group.getByRole('button', { name: 'All work', exact: true }).click();
  await page.getByRole('button', { name: 'View all 18 projects' }).click();
  await expect(page.locator('.project-card')).toHaveCount(18);
  await expect(page.locator('.project-card img').first()).toHaveJSProperty('complete', true);
  expect(await page.locator('.project-card img').first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('estimate submission sends expected fields and only confirms after acceptance', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByLabel('Your name *').fill('Test Customer');
  await page.getByLabel('Email address *').fill('test@example.com');
  await page.getByLabel('Project location *').fill('Project city');
  await page.getByLabel('What do you have in mind? *').fill('Drywall and framing for an interior renovation.');
  let payload = '';
  await page.route('**/*', async route => {
    if (route.request().method() === 'POST') {
      payload = route.request().postData() || '';
      await route.fulfill({ status: 500, body: 'Temporary failure' });
    } else await route.continue();
  });
  await page.getByRole('button', { name: 'Get my estimate' }).click();
  await expect(page.getByRole('alert')).toContainText('Your inquiry hasn’t been sent.');
  await expect(page.getByLabel('Your name *')).toHaveValue('Test Customer');
  expect(payload).toContain('form-name=project-inquiry');
  expect(payload).toContain('email=test%40example.com');
  await page.unroute('**/*');
  await page.route('**/*', async route => {
    if (route.request().method() === 'POST') await route.fulfill({ status: 200, body: 'Accepted' });
    else await route.continue();
  });
  await page.getByRole('button', { name: 'Get my estimate' }).click();
  await expect(page).toHaveURL(/\/thank-you\//);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Your inquiry is in.');
});

test('homepage and estimate form pass automated accessibility checks', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const violations = results.violations.map(violation => ({ id: violation.id, nodes: violation.nodes.map(node => ({ target: node.target, message: node.failureSummary })) }));
  expect(violations).toEqual([]);
});

test('navigation, service details and layout work at narrow widths', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' }).click();
    await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  }
  await page.locator('.craft-list summary').filter({ hasText: 'For contractors & businesses' }).click();
  await expect(page.locator('.craft-list details[open]')).toContainText('Share your scope, location and bid deadline');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBeFalsy();
  await page.evaluate(() => { window.scrollTo({ top: 0, behavior: 'instant' }); (document.activeElement as HTMLElement)?.blur(); });
  await page.evaluate(async () => { await document.fonts.ready; document.querySelectorAll('.reveal-pending').forEach(el => el.classList.remove('reveal-pending')); });
  await page.screenshot({ path: `.qa/${testInfo.project.name}.png`, fullPage: true });
});

test('core content and native inquiry work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Interior finishing.');
  await expect(page.getByRole('form')).toHaveAttribute('method', 'POST');
  await expect(page.getByRole('form')).toHaveAttribute('action', '/thank-you/');
  await expect(page.locator('.project-card').first()).toHaveAttribute('href', /\.webp$/);
  await context.close();
});

test('the primary action is visible immediately and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const action = page.getByRole('link', { name: 'Get an estimate for your project', exact: true });
  await expect(action).toBeInViewport({ ratio: 1 });
  expect(await action.evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  await expect(page.locator('.client-cell')).toHaveCount(8);
  await action.click();
  await expect(page.getByLabel('Your name *')).toBeInViewport();
  await page.locator('.form-extra summary').click();
  await expect(page.getByLabel('Company', { exact: true })).toBeVisible();
});

test('mobile action follows the browsing context without competing with the form', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Floating action is only used on mobile.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.mobile-contact')).toHaveCount(0);
  await page.locator('#clients').scrollIntoViewIfNeeded();
  await expect(page.locator('.mobile-contact')).toBeVisible();
  await page.locator('.mobile-contact').getByRole('link', { name: 'Get an estimate' }).click();
  await expect(page.getByLabel('Your name *')).toBeInViewport();
  await expect(page.locator('.mobile-contact')).toHaveCount(0);
});

test('intermediate widths and supporting pages remain accessible', async ({ page }) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No overflow at ${width}px`).toBeTruthy();
  }
  for (const path of ['/privacy/', '/thank-you/']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    const violations = results.violations.map(violation => ({ id: violation.id, targets: violation.nodes.map(node => node.target) }));
    expect(violations).toEqual([]);
  }
});

test('header phone number stays visible and callable at every layout size', async ({ page }) => {
  for (const width of [320, 390, 701, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const phone = page.locator('header .header-phone');
    await expect(phone).toBeVisible();
    await expect(phone.locator('span')).toBeVisible();
    await expect(phone).toHaveText('647.210.0253');
    await expect(phone).toHaveAttribute('href', 'tel:+16472100253');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No overflow at ${width}px`).toBeTruthy();
  }
});
