import { ProductSchema } from 'models/product';
import { z } from 'zod';
import { zodDeepPartial } from 'zod-deep-partial';

export const AddProductResponseSchema = zodDeepPartial(ProductSchema).extend({
  id: ProductSchema.shape.id,
});

export type AddProductResponse = z.infer<typeof AddProductResponseSchema>;
