// SESSION 5 WARM-UP: as const and literal types
//
// Q1 (recap, answer in chat): why must a value be passed to addInitScript as an argument?
//
// Q2 (code): finish countBySeverity. Return how many bugs have the given severity.
//   Example: two of the three bugs below are 'high', so the answer is 2.
//
// Q3 (answer in chat): try countBySeverity(bugs, 'urgent'). What does your editor say, and why?
//
// Run: npx playwright test tests/unit/warmup-05.spec.ts --project=unit
import { test, expect } from '@playwright/test';

// `as const` keeps the exact words, not just "some strings".
const SEVERITIES = ['low', 'medium', 'high'] as const;

// A literal type made from that list: 'low' | 'medium' | 'high'.
type Severity = (typeof SEVERITIES)[number];

type Bug = { title: string; severity: Severity };

function countBySeverity(bugs: Bug[], severity: Severity): number {
  return bugs.filter((bug) => bug.severity === severity).length;
}

test('counts the high severity bugs', () => {
  const bugs: Bug[] = [
    { title: 'Login fails', severity: 'high' },
    { title: 'Typo on footer', severity: 'low' },
    { title: 'Cart total is wrong', severity: 'high' },
  ];

  expect(countBySeverity(bugs, 'high')).toBe(2);
});
