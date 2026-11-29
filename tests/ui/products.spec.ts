import { test, expect } from '@fixtures/index';

test('search shows only matching products', { tag: '@smoke' }, async ({ homePage }) => {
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
});
