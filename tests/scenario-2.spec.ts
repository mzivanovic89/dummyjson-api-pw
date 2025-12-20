import { test, expect } from 'base/test';
import Generate from 'util/Generate';

test.describe('POST /products/add', () => {
  test('Verify response when creating product with title, description, price and brand', async ({
    api,
  }) => {
    const product = Generate.product();

    const addProductResponse = await api.product.add(product);

    expect.soft(addProductResponse.body.id).toBeGreaterThan(0);
    expect.soft(addProductResponse.body).toMatchObject(product);
  });
});
