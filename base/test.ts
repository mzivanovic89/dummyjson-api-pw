import {
  APIResponse,
  expect as baseExpect,
  test as baseTest,
} from '@playwright/test';
import API from 'fixtures/API';
import { ZodType } from 'zod';

interface BaseFixtures {
  api: API;
}

export const test = baseTest.extend<BaseFixtures>({
  api: async ({ request }, use) => {
    await use(new API(request));
  },
});

export const expect = baseExpect.extend({
  toMatchSchema: async (response: APIResponse, schema: ZodType) => {
    const responseBody = (await response.json()) as unknown;
    const result = await schema.safeParseAsync(responseBody);

    if (result.success) {
      return {
        pass: true,
        message: () => 'Response matches schema.',
      };
    }

    return {
      pass: false,
      message: () => `Response does not match schema: ${result.error}`,
    };
  },
});
