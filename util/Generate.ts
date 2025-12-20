import { faker } from '@faker-js/faker';

/**
 * Utility class for generating test data.
 */
export default class Generate {
  static product() {
    return {
      title: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      brand: faker.food.fruit(),
    };
  }
}
