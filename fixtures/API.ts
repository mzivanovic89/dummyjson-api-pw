import { APIRequestContext } from '@playwright/test';
import ProductRequest from '../helpers/request/product/ProductRequest';

export default class API {
  constructor(private readonly api: APIRequestContext) {}

  readonly product = new ProductRequest(this.api);
}
