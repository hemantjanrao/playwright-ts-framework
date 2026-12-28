// SESSION 5: locators, auto-waiting, web-first assertions
//
// A locator is a description of how to find an element. It searches only when you
// use it, so it still works if the page redraws.
import { test, expect } from '@playwright/test';

// A tiny shop. The buttons unlock after 1s, and the message appears 1s after a click.
const shop = `
  <div data-test="product"><h2>Pliers</h2><button disabled>Add to cart</button></div>
  <div data-test="product"><h2>Hammer</h2><button disabled>Add to cart</button></div>
  <p id="status"></p>
  <script>
    setTimeout(() => document.querySelectorAll('button').forEach((b) => (b.disabled = false)), 1000);
    document.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const name = b.parentElement.querySelector('h2').textContent;
      setTimeout(() => (document.querySelector('#status').textContent = name + ' added'), 1000);
    }));
  </script>
`;

// Worked example
test('the shop lists two products', async ({ page }) => {
  await page.setContent(shop);

  const products = page.getByTestId('product'); // data-test="product"

  await expect(products).toHaveCount(2);
  await expect(products.getByRole('heading')).toHaveText(['Pliers', 'Hammer']);
});

// YOUR TURN
// Q1: click "Add to cart" for Pliers only.
//     Start from page.getByTestId('product'), narrow with .filter({ hasText: ... }),
//     then find the button with getByRole('button', { name: ... }).
// Q2: expect #status to have the text "Pliers added".
// Q3 (answer in chat): you added no waits. Why does the test still pass?
test('adds pliers to the cart', async ({ page }) => {
  await page.setContent(shop);
  // Step 1: make a constant named pliers that points at the Pliers card only.
  // Q1 goes here

  const pliers = page.getByTestId('product').filter({ hasText: 'Pliers' });

  await pliers.getByRole('button', { name: 'Add to cart' }).click();

  // Step 2: click the button.
  // Q2 goes here
  // Next step: change the line below so it checks the #status element itself, using toHaveText.
  await expect(page.locator('#status')).toHaveText('Pliers added');
});

// Q4 (answer in chat): open utils/constants.ts at ROUTES. Hover over ROUTES.cart.
//     What is its type? What would the type be without "as const"?
