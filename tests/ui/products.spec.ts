import { test, expect } from '@fixtures/index';

test(
  'search shows only matching products',
  { tag: ['@smoke', '@regression'] },
  async ({ homePage }) => {
    const query = 'Pliers';

    await homePage.open();
    await homePage.search(query);

    // Assert the rule, not seed-data counts: every result matches the query.
    const names = await homePage.productNames.allTextContents();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) expect(name).toMatch(new RegExp(query, 'i'));

    await expect(homePage.searchResultCount).toHaveText(
      `${names.length} products found for '${query}'`,
    );
    await expect(homePage.productByName(query)).toBeVisible();
  },
);

test('search sorts by name asc/desc', { tag: '@smoke' }, async ({ homePage, page }) => {
  test.step('Open homepage', async () => {
    await homePage.open();
    await homePage.search('Pliers');
  });

  const names = await homePage.productNames.allTextContents();
  const asc = names.map((n) => n.trim()).sort((a, b) => a.localeCompare(b));

  // The shop sends the sort as an HTTP QUERY with a JSON body, so match on the body, not the URL.
  const sortResponse = (sort: string) =>
    page.waitForResponse(
      (res) =>
        res.request().method() === 'QUERY' &&
        res.ok() &&
        res.request().postDataJSON().sort === sort,
    );

  // Start listening before the click, or a fast response can arrive before we are waiting.
  await test.step('ascending', async () => {
    const ascDone = sortResponse('name,asc');
    await homePage.sortSelect.selectOption('name,asc');
    await ascDone;
    await expect(homePage.productNames).toHaveText(asc);
  });

  await test.step('descending', async () => {
    const descDone = sortResponse('name,desc');
    await homePage.sortSelect.selectOption('name,desc');
    await descDone;
    await expect(homePage.productNames).toHaveText([...asc].reverse());
  });
});
