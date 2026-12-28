// SESSION 5: literal types
import { test, expect } from '@playwright/test';
import { ROUTES } from '@utils/constants';

// Worked example: the same idea on a different object
const COLOURS = { sky: 'blue', grass: 'green' } as const;
type ColourKey = keyof typeof COLOURS; // 'sky' | 'grass'
export const favourite: ColourKey = 'sky';

// Q5 (YOUR TURN): make RouteName allow only the keys of ROUTES ('home', 'cart', ...).
//     Don't type the names by hand.

type RouteName = keyof typeof ROUTES 

// This line proves it: 'basket' is not a route, so TypeScript must reject it.
// @ts-expect-error
export const wrong: RouteName = 'basket';

test('cart is a route name', () => {
  const name: RouteName = 'cart';
  expect(name in ROUTES).toBe(true);
});
