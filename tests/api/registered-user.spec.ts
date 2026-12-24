import { z } from 'zod';
import { test, expect } from '@fixtures/registered-user.fixture';

// Needs the local Toolshop and its seeded admin; skipped where those are not configured (CI api job).
test.skip(!process.env.E2E_ADMIN_EMAIL, 'E2E_ADMIN_EMAIL is not set');

test('a newly registered user can log in', async ({ apiClient, registeredUser }) => {
  const { access_token } = await apiClient.postValidated(
    '/users/login',
    { email: registeredUser.email, password: registeredUser.password },
    z.object({ access_token: z.string() }),
    200,
  );
  expect(access_token).not.toBe('');
});

test('login works once the new user is ready', async ({ apiClient, registeredUser }) => {
  await expect
    .poll(
      async () => {
        const result = await apiClient.postResult('/users/login', {
          email: registeredUser.email,
          password: registeredUser.password,
        });
        return result.status;
      },
      { intervals: [250, 500, 1_000], timeout: 10_000 },
    )
    .toBe(200);
});

test('login returns a token once the new user is ready', async ({ apiClient, registeredUser }) => {
  await expect(async () => {
    const { access_token } = await apiClient.postValidated(
      '/users/login',
      { email: registeredUser.email, password: registeredUser.password },
      z.object({ access_token: z.string() }),
      200,
    );
    expect(access_token).not.toBe('');
  }).toPass({ intervals: [250, 500, 1_000], timeout: 10_000 });
});
