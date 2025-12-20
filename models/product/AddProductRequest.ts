import { ProductSchema } from 'models/product';
import { z } from 'zod';
import { zodDeepPartial } from 'zod-deep-partial';

export const AddProductRequestSchema = zodDeepPartial(
  ProductSchema.omit({
    id: true,
  })
);

export type AddProductRequest = z.infer<typeof AddProductRequestSchema>;
