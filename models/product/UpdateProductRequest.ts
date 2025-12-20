import { ProductSchema } from 'models/product';
import { z } from 'zod';
import { zodDeepPartial } from 'zod-deep-partial';

export const UpdateProductRequestSchema = zodDeepPartial(
  ProductSchema.omit({
    id: true,
  })
);

export type UpdateProductRequest = z.infer<typeof UpdateProductRequestSchema>;
