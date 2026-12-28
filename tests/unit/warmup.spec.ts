import { test, expect } from '@playwright/test';

// SESSION 4 WARM-UP: function types
//
// Q1 (code): Finish countWhere below. It gets a list of numbers and a check function.
//   Return how many numbers pass the check.
//   Example: [120, 900, 300, 1500] with "more than 500" gives 2.
//
// Q2 (recap, say it in your own words): In toPass, what goes inside the block,
//   and what stays outside?
//
// Run: npx playwright test tests/unit/warmup.spec.ts --project=unit
//
// A function type describes a function: what goes in, and what comes out.
type Check = (value: number) => boolean;

// Count how many values pass the check.
function countWhere(values: number[], check: Check): number {
  let count = 0;
  values.forEach(value => {
    if (check(value)) {
      count++;
    }
  });
  return count;
}

test('counts the response times that are too slow', () => {
  const responseTimesMs = [120, 900, 300, 1500];

  const slow = countWhere(responseTimesMs, (ms) => ms < 150);

  expect(slow).toBe(1);
});
