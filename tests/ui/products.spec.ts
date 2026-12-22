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

test('search sorts by name asc/desc', { tag: '@smoke' }, async ({ homePage }) => {
  await homePage.open();
  await homePage.search('Pliers');
  const names = await homePage.productNames.allTextContents();
  const asc = names.map((n) => n.trim()).sort((a, b) => a.localeCompare(b));

  await homePage.sortSelect.selectOption('name,asc');
  await expect(homePage.productNames).toHaveText(asc);

  await homePage.sortSelect.selectOption('name,desc');
  await expect(homePage.productNames).toHaveText([...asc].reverse());
});
