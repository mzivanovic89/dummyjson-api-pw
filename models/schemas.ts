import {
  AddProductRequestSchema,
  AddProductResponseSchema,
  GetAllProductsResponseSchema,
  UpdateProductRequestSchema,
  UpdateProductResponseSchema,
} from 'models/product';
import { ZodType } from 'zod';

type Schemas = {
  response: Record<string, Record<string, ZodType>>;
  request: Record<string, Record<string, ZodType>>;
};

export const schemas = {
  response: {
    products: {
      getAll: GetAllProductsResponseSchema,
      add: AddProductResponseSchema,
      update: UpdateProductResponseSchema,
    },
  },
  request: {
    products: {
      add: AddProductRequestSchema,
      update: UpdateProductRequestSchema,
    },
  },
} satisfies Schemas;
