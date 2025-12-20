import { z } from 'zod';
import { ProductSchema } from 'models/product';

export const GetAllProductsResponseSchema = z.strictObject({
  products: z.array(ProductSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type GetAllProductsResponse = z.infer<
  typeof GetAllProductsResponseSchema
>;
