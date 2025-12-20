import { expect, test } from 'base/test';

const MAX_RESPONSE_TIME_MS = 1000;
const scenarios = [{ delay: 0 }, { delay: 5000 }, { delay: 6000 }];

test.describe('GET /products performance', () => {
  for (const scenario of scenarios) {
    test(`Verify response time with delay: ${scenario.delay} ms`, async ({
      api,
    }) => {
      const response = await api.product.getAll({ delay: scenario.delay });

      expect(response.duration).toBeLessThan(MAX_RESPONSE_TIME_MS);
    });
  }
});
