import { expect, test } from 'base/test';
import Generate from 'util/Generate';

test.describe('PUT /product', () => {
  test('Verify update 3rd product response', async ({ api }) => {
    // get 3rd product
    const productsResponse = await api.product.getAll({ skip: 2, limit: 1 });
    const thirdProduct = productsResponse.body.products[0];

    const product = Generate.product();

    const updateProductResponse = await api.product.update(
      thirdProduct.id,
      product
    );

    const expectedProduct = {
      id: thirdProduct.id,
      category: thirdProduct.category,
      discountPercentage: thirdProduct.discountPercentage,
      rating: thirdProduct.rating,
      stock: thirdProduct.stock,
      thumbnail: thirdProduct.thumbnail,
      images: thirdProduct.images,
      ...product,
    };

    expect.soft(updateProductResponse.body).toMatchObject(expectedProduct);
  });
});
