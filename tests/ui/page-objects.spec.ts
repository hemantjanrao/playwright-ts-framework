// SESSION 6, STEP 1: your first page object
//
// A class is a blueprint. `new` builds one object from it.
// A page object keeps the locators and actions of one screen in one place.
// Real example to copy the shape from: pages/LoginPage.ts
//
// Q1 (code): write a class named SignInForm with
//     - a readonly field emailInput, of type Locator
//     - a constructor that takes page (type Page) and sets
//       this.emailInput with page.getByTestId('email')
//     Do not use "extends" yet. That is step 2.
//
// Q2 (code): in the test, make one with new, fill the email with
//     'asha@shop.test', and expect the input to have that value.
//
// Q3 (answer in chat): the constructor runs BEFORE the form is on the page.
//     Why is that not a problem?
//
// Run: npx playwright test tests/ui/page-objects.spec.ts --project=chromium --no-deps
import { test, expect, type Locator, type Page } from '@playwright/test';

const form = `<input data-test="email" />`;

class SignInForm {
  readonly emailInput: Locator;
  constructor(page: Page) {
    this.emailInput = page.getByTestId('email');
  }
}

test('fills the email through a page object', async ({ page }) => {
  // Q2 goes here: first create the object
  const signInForm = new SignInForm(page);
  await page.setContent(form);

  // then fill and expect
  signInForm.emailInput.fill('asha@shop.test');
  await expect(signInForm.emailInput).toHaveValue('asha@shop.test');
});
