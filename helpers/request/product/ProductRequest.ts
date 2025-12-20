import { APIRequestContext } from '@playwright/test';
import { test, expect } from 'base/test';
import { schemas } from 'models/schemas';
import { StatusCodes } from 'http-status-codes';
import {
  AddProductRequest,
  AddProductResponse,
  GetAllProductsResponse,
  UpdateProductResponse,
  UpdateProductRequest,
} from 'models/product';
import { ResponseWrapper } from 'types/ResponseWrapper';
import { timerAsync } from 'util/timer';

/**
 * Handles API requests related to products.
 */
export default class ProductRequest {
  constructor(private readonly api: APIRequestContext) {}

  async getAll(options?: {
    limit?: number;
    skip?: number;
    delay?: number;
  }): Promise<ResponseWrapper<GetAllProductsResponse>> {
    const limit = options?.limit ?? 0;
    const skip = options?.skip ?? 0;
    const delay = options?.delay ?? 0;

    return test.step('ProductRequest.getAllProducts', async () => {
      const { result: response, duration } = await timerAsync(() =>
        this.api.get('/products', {
          params: {
            skip,
            limit,
            delay,
          },
        })
      );

      // verify status code
      expect(response.status()).toBe(StatusCodes.OK);

      // verify response contract
      await expect(response).toMatchSchema(schemas.response.products.getAll);

      // parse response
      const getProductsResponse =
        await schemas.response.products.getAll.parseAsync(
          await response.json()
        );

      return {
        status: response.status(),
        body: getProductsResponse,
        duration,
      };
    });
  }

  async add(
    product: AddProductRequest
  ): Promise<ResponseWrapper<AddProductResponse>> {
    return test.step('ProductRequest.addProduct', async () => {
      const { result: response, duration } = await timerAsync(() =>
        this.api.post('/products/add', {
          data: product,
        })
      );

      // verify status code
      expect(response.status()).toBe(StatusCodes.CREATED);

      // verify response contract
      await expect(response).toMatchSchema(schemas.response.products.add);

      // parse response
      const addProductResponse = await schemas.response.products.add.parseAsync(
        await response.json()
      );

      return {
        status: response.status(),
        body: addProductResponse,
        duration,
      };
    });
  }

  async update(
    id: number,
    product: UpdateProductRequest
  ): Promise<ResponseWrapper<UpdateProductResponse>> {
    return test.step('ProductRequest.update', async () => {
      const { result: response, duration } = await timerAsync(() =>
        this.api.patch(`/products/${id}`, {
          data: product,
        })
      );

      // verify status code
      expect(response.status()).toBe(StatusCodes.OK);

      // verify response contract
      await expect(response).toMatchSchema(schemas.response.products.update);

      // parse response
      const updateProductResponse =
        await schemas.response.products.update.parseAsync(
          await response.json()
        );

      return {
        status: response.status(),
        body: updateProductResponse,
        duration,
      };
    });
  }
}
