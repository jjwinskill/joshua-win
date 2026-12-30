import { expect, test } from '@playwright/test';

// What the public gets from the live site: the exit checks for #6.

const noRedirects = { maxRedirects: 0 } as const;

test.describe('noindex', () => {
  for (const [path, status] of [
    ['./', 200],
    ['no-such-page/', 404],
    ['_astro/no-such-file.js', 404],
  ] as const) {
    test(`${path} is a ${status} with noindex`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(status);
      expect(response.headers()['x-robots-tag']).toBe('noindex');
    });
  }
});

test('the home page is the built site, and it counts visits', async ({ request }) => {
  const html = await (await request.get('./')).text();
  expect(html).toMatch(/<h1\b/i);
  expect(html).toContain('cloudflareinsights');
});

test('Mahjitos is served at /skill/mahjitos/, with noindex', async ({ request }) => {
  const response = await request.get('mahjitos/');
  expect(response.status()).toBe(200);
  expect(response.headers()['x-robots-tag']).toBe('noindex');
  expect(await response.text()).toContain('<title>Mahjitos</title>');
});

test('The Long Count is served at /skill/the-long-count/, with noindex', async ({ request }) => {
  const response = await request.get('the-long-count/');
  expect(response.status()).toBe(200);
  expect(response.headers()['x-robots-tag']).toBe('noindex');
  const html = await response.text();
  expect(html).toContain('<title>The Long Count</title>');
  // Built for this address, and not for the one of its test version: its script, and the picture in a
  // link's preview.
  const script = /<script type="module"[^>]* src="\/skill\/the-long-count\/(assets\/[^"]+)"/.exec(
    html,
  );
  expect(script).not.toBeNull();
  expect(html).toContain('content="https://joshua.win/skill/the-long-count/preview.jpg"');
  // Its About page says that it doesn't track you, so it has no beacon. Only the live page can show
  // one that Cloudflare adds by itself.
  expect(html).not.toContain('cloudflareinsights');
  // The licenses of its sounds, its typefaces and the code it's built with ask for theirs to go along.
  const licenses = ['sounds/credits.md', 'font-licenses.txt', 'licenses.md'];
  for (const file of [script?.[1], 'preview.jpg', ...licenses]) {
    const answer = await request.get(`the-long-count/${file}`);
    expect(answer.status(), file).toBe(200);
    expect(answer.headers()['x-robots-tag'], file).toBe('noindex');
  }
});

test.describe('redirects', () => {
  const home = 'https://joshua.win/skill/';
  for (const [from, to] of [
    ['https://joshua.win/', home],
    ['https://joshua.win/skill', home],
    ['https://www.joshua.win/', home],
    ['https://www.joshua.win/skill/no-such-page/', `${home}no-such-page/`],
    ['http://joshua.win/skill/', home],
  ] as const) {
    test(`${from} → ${to}`, async ({ request }) => {
      const response = await request.get(from, noRedirects);
      expect(response.status()).toBe(301);
      expect(response.headers()['location']).toBe(to);
      expect(response.headers()['x-robots-tag']).toBe('noindex');
    });
  }
});
