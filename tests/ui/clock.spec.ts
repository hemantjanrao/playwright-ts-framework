import { test, expect } from '@playwright/test';

// A tiny page of our own, so the lesson needs no app: a "Resend code" button
// that unlocks after a 30 second countdown, like an OTP screen.
const resendPage = `
  <button id="resend" disabled>Resend code</button>
  <p id="countdown">30</p>
  <script>
    let left = 30;
    const timer = setInterval(() => {
      left -= 1;
      document.querySelector('#countdown').textContent = left;
      if (left === 0) {
        clearInterval(timer);
        document.querySelector('#resend').disabled = false;
      }
    }, 1000);
  </script>
`;

// Worked example: 30 seconds pass in milliseconds.
test('countdown reaches zero without waiting', async ({ page }) => {
  await page.clock.install(); // before the page starts its timers
  await page.setContent(resendPage);

  await page.clock.runFor(30_000);

  await expect(page.locator('#countdown')).toHaveText('0');
});

// YOUR TURN: prove the button unlocks at exactly 30 seconds, not earlier.
test('resend stays locked until the 30th second', async ({ page }) => {
  await page.clock.install();
  await page.setContent(resendPage);
  // Q1: move time forward 29 seconds. Expect the #resend button to be disabled.
  await page.clock.runFor(29_000);
  await expect(page.locator('#resend')).toBeDisabled();
  // Q2: move 1 more second. Expect the button to be enabled.
  await page.clock.runFor(1_000);
  await expect(page.locator('#resend')).toBeEnabled();
  // Q3 (answer in chat): why check both sides, and not only "enabled after 30s"?
  // Useful: page.clock.runFor(ms), page.locator('#resend'),
  //         toBeDisabled(), toBeEnabled()
});
