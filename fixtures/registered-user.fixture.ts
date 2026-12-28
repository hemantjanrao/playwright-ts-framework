import { faker } from '@faker-js/faker';
import type { APIRequestContext } from '@playwright/test';
import { z } from 'zod';
import { test as base, expect } from '@fixtures/index';
import { ApiClient } from '@utils/api-client';
import { logger } from '@utils/logger';

/** Marks users this fixture created, so cleanup never touches anyone else. */
const PREFIX = 'e2e-temp-';
/** Older leftovers are deleted; newer ones may belong to a running test or an investigation. */
const KEEP_FAILED_MS = 60 * 60 * 1000;

export type RegisteredUser = { id: string; email: string; password: string };

const TokenSchema = z.object({ access_token: z.string() });
const CreatedSchema = z.object({ id: z.string() });
const SearchSchema = z.object({ data: z.array(z.object({ id: z.string(), email: z.string() })) });

async function adminClient(request: APIRequestContext, baseUrl: string): Promise<ApiClient> {
  const { access_token } = await new ApiClient(request, { baseUrl }).postValidated(
    '/users/login',
    { email: process.env.E2E_ADMIN_EMAIL, password: process.env.E2E_ADMIN_PASSWORD },
    TokenSchema,
    200,
  );
  return new ApiClient(request, {
    baseUrl,
    extraHeaders: { Authorization: `Bearer ${access_token}` },
  });
}

async function deleteLeftovers(admin: ApiClient): Promise<void> {
  // ponytail: first page only (15 users); the rest go on later runs.
  const { data } = await admin.getValidated(`/users/search?q=${PREFIX}`, SearchSchema, 200);
  for (const { id, email } of data) {
    const createdAt = Number(email.slice(PREFIX.length).split('-')[0]);
    if (email.startsWith(PREFIX) && Date.now() - createdAt > KEEP_FAILED_MS) {
      await admin.delete(`/users/${id}`, 204);
      logger.info('Deleted leftover user', { email });
    }
  }
}

export const test = base.extend<{ registeredUser: RegisteredUser }>({
  registeredUser: async ({ request, config, generatedUser }, use, testInfo) => {
    // ── setup ──
    await deleteLeftovers(await adminClient(request, config.apiBaseUrl));

    const email = `${PREFIX}${Date.now()}-${faker.string.alphanumeric(6).toLowerCase()}@example.com`;
    const password = `Aa1!${faker.string.alphanumeric(16)}`;
    const { id } = await new ApiClient(request, { baseUrl: config.apiBaseUrl }).postValidated(
      '/users/register',
      {
        first_name: generatedUser.firstName,
        last_name: generatedUser.lastName.slice(0, 20),
        email,
        password,
      },
      CreatedSchema,
      201,
    );

    await use({ id, email, password }); // ── the test runs here ──

    // ── teardown: runs even when the test failed ──
    if (testInfo.status !== testInfo.expectedStatus) {
      logger.warn('Test failed, keeping user for investigation', { email });
      return;
    }
    // Log in again: the earlier token may have expired during a long test.
    const admin = await adminClient(request, config.apiBaseUrl);
    await admin.delete(`/users/${id}`, 204);
    logger.info('Deleted user', { email });
  },
});

export { expect };
