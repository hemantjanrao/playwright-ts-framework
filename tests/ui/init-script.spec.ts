// SESSION 4, part 2: addInitScript and function types
//
// addInitScript runs your function inside the browser BEFORE the page's own scripts,
// every time a page loads. Use it to set up state: a token, a flag, a fake value.
import { test, expect, type Page } from '@playwright/test';

// A tiny fake app served by page.route, so no real app is needed.
const app = `
  <p id="greeting">Guest</p>
  <div id="banner">We use cookies</div>
  <script>
    if (localStorage.getItem('auth-token')) document.querySelector('#greeting').textContent = 'Signed in';
    if (localStorage.getItem('cookies') === 'accepted') document.querySelector('#banner').remove();
  </script>
`;

async function openApp(page: Page): Promise<void> {
  await page.route('http://practice.test/', (route) =>
    route.fulfill({ contentType: 'text/html', body: app }),
  );
  await page.goto('http://practice.test/');
}

// Worked example: start the test already signed in.
test('a saved token signs the user in', async ({ page }) => {
  // The function runs in the browser, so it cannot see variables from this file.
  // Anything it needs is passed as the second argument.
  await page.addInitScript((token: string) => {
    localStorage.setItem('auth-token', token);
  }, 'fake-token');

  await openApp(page);

  await expect(page.locator('#greeting')).toHaveText('Signed in');
});

// YOUR TURN
// Q1: finish the type, so it describes one localStorage entry: a key and a value.
// Q2: use addInitScript to save { key: 'cookies', value: 'accepted' } before the page loads.
//     Pass the object as the second argument.
// Q3: expect the #banner to be hidden (toBeHidden).
// Q4 (answer in chat): why must the value be passed as an argument?
type StorageEntry = {
  key:string;
  value:string;
};

test('accepted cookies hide the banner', async ({ page }) => {
  const entry: StorageEntry = { key: 'cookies', value: 'accepted' };
  // Q2 goes here
  await page.addInitScript((entry: StorageEntry) => {
    localStorage.setItem(entry.key, entry.value);
  }, entry);
  await openApp(page);

  // Q3 goes here

  await expect(page.locator('#banner')).toBeHidden();
});
