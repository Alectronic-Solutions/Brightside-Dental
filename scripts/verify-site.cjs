async page => {
  const base = 'http://localhost:3100/Brightside-Dental';
  const errors = [];
  const failures = [];
  page.on('pageerror', error => errors.push(error.message));
  const check = (name, ok) => { if (!ok) failures.push(name); };
  const routes = ['', '/about', '/services', '/services/general-dentistry', '/services/cosmetic-dentistry', '/services/dental-implants', '/services/invisalign', '/services/emergency-dentistry', '/new-patients', '/contact', '/gallery', '/reviews', '/faq', '/privacy-policy', '/terms-of-use', '/accessibility', '/sitemap-page'];

  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      const state = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        main: document.querySelectorAll('main').length,
        h1: document.querySelectorAll('h1').length,
        noindex: /noindex/.test(document.querySelector('meta[name="robots"]')?.content ?? ''),
      }));
      check(`${width}${route || '/'} ${JSON.stringify(state)}`, response.status() === 200 && !state.overflow && state.main === 1 && state.h1 === 1 && state.noindex);
    }
  }

  // Phone menu: opens, closes on Escape, hands focus back.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/contact');
  const open = page.getByRole('button', { name: 'Open menu', exact: true });
  await open.click();
  const menu = page.getByRole('dialog', { name: 'Navigation menu' });
  await menu.waitFor();
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'hidden' });
  check('menu returns focus', await open.evaluate(el => el === document.activeElement));

  // Appointment form: shows errors, then the "nothing was sent" screen.
  const posts = [];
  page.on('request', r => { if (r.method() !== 'GET') posts.push(r.url()); });
  await page.getByRole('button', { name: 'Send request' }).click();
  check('form shows 5 errors', await page.locator('[aria-invalid="true"]').count() === 5);
  await page.getByRole('textbox', { name: 'Full name' }).fill('Demo Visitor');
  await page.getByRole('textbox', { name: 'Phone number' }).fill('9165550100');
  await page.getByRole('textbox', { name: 'Email address' }).fill('demo@example.com');
  await page.getByRole('combobox', { name: 'What do you need?' }).selectOption('general-checkup');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Send request' }).click();
  const done = page.getByRole('heading', { name: 'Demo request complete' });
  await done.waitFor();
  check('success heading focused', await done.evaluate(el => el === document.activeElement));
  check('form sent nothing', posts.length === 0);

  // Before and after slider.
  await page.goto(base + '/services/general-dentistry');
  await page.getByRole('button', { name: 'Show after', exact: true }).click();
  const slider = page.getByRole('slider');
  check('slider shows after', await slider.getAttribute('aria-valuenow') === '0');
  await slider.focus();
  await page.keyboard.press('End');
  check('slider keyboard', await slider.getAttribute('aria-valuenow') === '100');

  // Gallery filter.
  await page.goto(base + '/gallery');
  const team = page.getByRole('button', { name: 'Team', exact: true });
  await team.click();
  check('gallery filter', await team.getAttribute('aria-pressed') === 'true');

  // Home: the tooth story moves with the scroll, and the estimate adds up.
  await page.goto(base + '/');
  const story = page.locator('[data-stage]');
  check('story starts at stage 0', await story.getAttribute('data-stage') === '0');
  await page.locator('#nerve').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await page.waitForFunction(() => document.querySelector('[data-stage]').dataset.stage === '3');
  const estimate = page.locator('section', { has: page.getByRole('radio') });
  const before = await estimate.innerText();
  await estimate.locator('input[type="radio"]:checked').first().focus();
  await page.keyboard.press('ArrowRight');
  check('estimate reacts to the keyboard', await estimate.innerText() !== before);

  if (failures.length || errors.length) throw new Error(JSON.stringify({ failures, errors }, null, 1));
  return { routeChecks: routes.length * 5, failures, errors };
}
