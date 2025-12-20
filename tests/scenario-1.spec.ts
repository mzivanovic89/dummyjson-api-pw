/* eslint-disable playwright/expect-expect */
import { test } from 'base/test';
import { Product } from 'models/product';

test.describe('GET /products', () => {
  test('Verify get all products response - V1 (single request)', async ({
    api,
  }) => {
    const getProductsResponse = await api.product.getAll();

    const oddIdProductTitles = getProductsResponse.body.products
      .filter((product) => product.id % 2 !== 0)
      .map((product) => product.title);

    console.log(oddIdProductTitles);
  });

  test('Verify get all products response - V2 (multiple requests)', async ({
    api,
  }) => {
    const products: Product[] = [];
    const LIMIT = 50;

    let skip = 0;
    let total = Infinity;

    while (products.length < total) {
      const getProductsResponse = await api.product.getAll({
        skip,
        limit: LIMIT,
      });

      products.push(...getProductsResponse.body.products);

      total = getProductsResponse.body.total;
      skip += LIMIT;
    }

    const oddIdProductTitles = products
      .filter((product) => product.id % 2 !== 0)
      .map((product) => product.title);

    console.log(oddIdProductTitles);
  });
});
