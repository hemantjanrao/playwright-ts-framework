// SESSION 6 WARM-UP: union types, object types, importing a constant
//
// Q1 (recap, answer in chat): before click() really clicks, what does Playwright
//     wait for? Name as many checks as you can.
//
// Q2 (code): write two types above the function.
//     Role: a union of literals, only 'admin' or 'customer'.
//     User: an object type with email (a string) and role (a Role).
//
// Q3 (code): finish emailsFor. Return the emails of the users who have that role.
//     Hint words: filter, then map.
//
// Q4 (code): in the second test, import ROUTES from '@utils/constants' and use it
//     in place of the question mark. Do not type the path yourself.
//
// Run: npx playwright test tests/unit/warmup-06.spec.ts --project=unit
import { test, expect } from '@playwright/test';
import { ROUTES } from '@utils/constants';

// Q2 goes here

type Role = 'admin' | 'customer';
type User = {
  email: string;
  role: Role;
};

// Q3 goes here
function emailsFor(users: User[], role: Role): string[] {
  return users.filter(user => user.role === role).map(user => user.email);
}

test('lists the admin emails', () => {
  const users: User[] = [
    { email: 'asha@shop.test', role: 'admin' },
    { email: 'ben@shop.test', role: 'customer' },
    { email: 'chen@shop.test', role: 'admin' },
  ];

  expect(emailsFor(users, 'admin')).toEqual(['asha@shop.test', 'chen@shop.test']);
});

test('the sign-in route', () => {
  // Q4 goes here: change '?' to the constant.
  const path: string = ROUTES.signIn as string;

  expect(path).toBe('/auth/login');
});
