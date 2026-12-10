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
  await expect(page.locator('.project-card')).toHaveCount(5);
  const project = page.locator('.project-card').first();
  await project.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('.dialog-controls')).toContainText('2 / 5');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(project).toBeFocused();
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
  await page.getByRole('button', { name: 'Request my estimate' }).click();
  await expect(page.getByRole('alert')).toContainText('Your inquiry hasn’t been sent.');
  await expect(page.getByLabel('Your name *')).toHaveValue('Test Customer');
  expect(payload).toContain('form-name=project-inquiry');
  expect(payload).toContain('email=test%40example.com');
  await page.unroute('**/*');
  await page.route('**/*', async route => {
    if (route.request().method() === 'POST') await route.fulfill({ status: 200, body: 'Accepted' });
    else await route.continue();
  });
  await page.getByRole('button', { name: 'Request my estimate' }).click();
  await expect(page).toHaveURL(/\/thank-you\//);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Your inquiry is in.');
});

test('homepage and estimate form pass automated accessibility checks', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const violations = results.violations.map(violation => ({ id: violation.id, nodes: violation.nodes.map(node => ({ target: node.target, message: node.failureSummary })) }));
  expect(violations).toEqual([]);
});

test('navigation, FAQs and layout work at narrow widths', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Our services' }).click();
    await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  }
  await page.getByText('What do you need to prepare an estimate?', { exact: true }).click();
  await expect(page.locator('.faq-list details[open]')).toContainText('Start with your project location');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBeFalsy();
  await page.evaluate(() => { window.scrollTo({ top: 0, behavior: 'instant' }); (document.activeElement as HTMLElement)?.blur(); });
  await page.screenshot({ path: `.qa/${testInfo.project.name}.png`, fullPage: true });
});

test('core content and native inquiry work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('A better finish.');
  await expect(page.getByRole('form')).toHaveAttribute('method', 'POST');
  await expect(page.getByRole('form')).toHaveAttribute('action', '/thank-you/');
  await expect(page.locator('.project-card').first()).toHaveAttribute('href', /\.webp$/);
  await context.close();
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
