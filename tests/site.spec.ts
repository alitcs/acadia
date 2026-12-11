import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('public content and the dedicated Netlify form are delivered as static HTML', async ({ request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBeTruthy();
  const home = await response.text();
  expect(home).toContain('Drywall &amp; interior walls');
  expect(home).toContain('Serving Newmarket, Ontario.');
  expect(home).toContain('Drywall Contractor in Newmarket, Ontario | Acadia Drywall');
  expect(home).toContain('"areaServed":"Newmarket, Ontario"');
  expect(home).toContain('application/ld+json');
  const estimate = await (await request.get('/estimate/')).text();
  expect(estimate).toContain('<title>Request an Estimate | Acadia Drywall</title>');
  expect(estimate).toContain('data-netlify="true"');
  expect(estimate).toContain('name="form-name" value="project-inquiry"');
  expect(estimate).toContain('noindex, follow');
  const thanks = await (await request.get('/thank-you/')).text();
  expect(thanks).toContain('noindex, follow');
  expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://acadiadrywall.ca/</loc>');
});

test('every primary landing action opens the same focused intake', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await expect(page.locator('.filters')).toHaveCount(0);
  await expect(page.getByRole('form')).toHaveCount(0);
  for (const action of await page.locator('a.button').all()) await expect(action).toHaveAttribute('href', '/estimate/');
  const primary = page.getByRole('link', { name: 'Get an estimate for your project', exact: true });
  await expect(primary).toBeInViewport({ ratio: 1 });
  await primary.click();
  await expect(page).toHaveURL(/\/estimate\//);
  await expect(page.getByRole('form')).toBeVisible();
  await expect(page.getByLabel('Your name *')).toBeInViewport();
  await expect(page.locator('input[required], textarea[required]')).toHaveCount(4);
  await expect(page.locator('.clients,.work')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('optional proof supports the same inquiry and restores viewer focus', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.project-grid--featured .project-card')).toHaveCount(3);
  await expect(page.locator('.work-archive .project-card').first()).not.toBeVisible();
  const first = page.locator('.project-card').first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations.map(item => item.id)).toEqual([]);
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('.dialog-controls')).toContainText('2 / 18');
  await expect(page.locator('.dialog-info .eyebrow')).toHaveText('Residential');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(first).toBeFocused();
  await page.locator('.work-archive summary').click();
  await expect(page.locator('.project-card:visible')).toHaveCount(18);
  await page.locator('.work-archive .project-card').first().click();
  await page.getByRole('dialog').getByRole('link', { name: 'Get an estimate', exact: true }).click();
  await expect(page).toHaveURL(/\/estimate\//);
  await expect(page.getByRole('form')).toBeVisible();
});

test('gallery browsing groups every project by category and wraps in both directions', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.project-grid--featured .project-caption > span')).toHaveText(['Residential', 'Commercial', 'Industrial']);
  await page.locator('.project-grid--featured .project-card').first().click();
  const sequence = [
    ...Array(5).fill('Residential'),
    ...Array(9).fill('Commercial'),
    ...Array(4).fill('Industrial'),
  ];
  const sources = new Set<string>();
  for (const [index, category] of sequence.entries()) {
    await expect(page.locator('.dialog-info .eyebrow')).toHaveText(category);
    await expect(page.locator('.dialog-controls > span')).toHaveText(`${index + 1} / 18`);
    sources.add(await page.locator('.dialog-image > img').getAttribute('src') || '');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  expect(sources.size).toBe(18);
  await expect(page.locator('.dialog-controls > span')).toHaveText('1 / 18');
  await page.getByRole('button', { name: 'Previous', exact: true }).click();
  await expect(page.locator('.dialog-info .eyebrow')).toHaveText('Industrial');
  await expect(page.locator('.dialog-controls > span')).toHaveText('18 / 18');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.dialog-info .eyebrow')).toHaveText('Residential');
  await expect(page.locator('.dialog-controls > span')).toHaveText('1 / 18');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.dialog-controls > span')).toHaveText('18 / 18');
  await page.keyboard.press('Escape');
  await page.locator('.project-grid--featured .project-card').nth(1).click();
  await expect(page.locator('.dialog-info .eyebrow')).toHaveText('Commercial');
  await expect(page.locator('.dialog-controls > span')).toHaveText('6 / 18');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('.dialog-info .eyebrow')).toHaveText('Commercial');
  await page.keyboard.press('Escape');
  await page.locator('.work-archive summary').click();
  await expect(page.locator('.work-archive .project-caption > span')).toHaveText([
    ...Array(4).fill('Residential'),
    ...Array(8).fill('Commercial'),
    ...Array(3).fill('Industrial'),
  ]);
});

test('inquiries preserve details on failure and confirm only after acceptance', async ({ page }) => {
  await page.goto('/estimate/');
  await page.getByLabel('Your name *').fill('Test Customer');
  await page.getByLabel('Email address *').fill('test@example.com');
  await page.getByLabel('Project location *').fill('Newmarket');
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

test('landing and intake meet automated accessibility checks', async ({ page }) => {
  for (const route of ['/', '/estimate/']) {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    const failures = result.violations.map(item => ({ id: item.id, targets: item.nodes.map(node => node.target) }));
    expect(failures).toEqual([]);
  }
});

test('optional business information stays available without blocking an inquiry', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.client-cell')).toHaveCount(8);
  await page.locator('.services-disclosure summary').click();
  await expect(page.locator('.services-content')).toContainText('Drywall & interior walls');
  await expect(page.locator('.services-content')).toContainText('Share your scope, location and bid deadline');
  await page.locator('#next-step').getByRole('link', { name: 'Get an estimate' }).click();
  await page.locator('.form-extra summary').click();
  await expect(page.getByLabel('Company', { exact: true })).toBeVisible();
});

test('the complete inquiry path works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4173/');
    await page.getByRole('link', { name: 'Get an estimate for your project', exact: true }).click();
    await expect(page).toHaveURL(/\/estimate\//);
    await expect(page.getByRole('form')).toHaveAttribute('method', 'POST');
    await expect(page.getByRole('form')).toHaveAttribute('action', '/thank-you/');
    await expect(page.getByLabel('Your name *')).toBeVisible();
  } finally { await context.close(); }
});

test('mobile follow-up action leads directly to intake', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'The floating action is mobile only.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.mobile-contact')).toHaveCount(0);
  await page.locator('#clients').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await expect(page.locator('.mobile-contact')).toBeVisible();
  await page.locator('#next-step').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await expect(page.locator('.mobile-contact')).toHaveCount(0);
  await page.locator('#clients').evaluate(element => element.scrollIntoView({ block: 'start' }));
  await expect(page.locator('.mobile-contact')).toBeVisible();
  await page.locator('.mobile-contact').getByRole('link', { name: 'Get an estimate' }).click();
  await expect(page).toHaveURL(/\/estimate\//);
  await expect(page.locator('.mobile-contact')).toHaveCount(0);
});

test('phone contact and layout work on both screens at every viewport size', async ({ page }) => {
  for (const width of [320, 390, 701, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/estimate/']) {
      await page.goto(route);
      const phone = page.locator('header .header-phone');
      await expect(phone.locator('span')).toBeVisible();
      await expect(phone).toHaveAttribute('href', 'tel:+16472100253');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} at ${width}px`).toBeTruthy();
    }
  }
});

test('supporting pages remain accessible', async ({ page }) => {
  for (const route of ['/privacy/', '/thank-you/']) {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations.map(item => ({ id: item.id, targets: item.nodes.map(node => node.target) }))).toEqual([]);
  }
});
