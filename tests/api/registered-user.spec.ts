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

// YOUR TURN: toPass practice. The steps are in the Tasks list on the teacher page.
test('login response is a bearer token that expires', async ({ apiClient, registeredUser }) => {
  // TODO: write the toPass block here

  await expect(async () => {
    const {access_token, expires_in, token_type} = await apiClient.postValidated(
      '/users/login',
      { email: registeredUser.email, password: registeredUser.password },
      z.object({ access_token: z.string(), expires_in: z.number(), token_type: z.string() }),
      200,
    );
    expect(access_token).not.toBe('');
    expect(expires_in).toBeGreaterThan(0);
    expect(token_type).toBe('bearer');
    return { access_token, expires_in, token_type };
  }).toPass({ intervals: [250, 500, 1_000], timeout: 10_000 });
});
