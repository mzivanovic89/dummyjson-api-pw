import { ProductSchema } from 'models/product';
import { z } from 'zod';

export const UpdateProductResponseSchema = z.strictObject({
  id: ProductSchema.shape.id,
  title: ProductSchema.shape.title,
  description: ProductSchema.shape.description,
  category: ProductSchema.shape.category,
  price: ProductSchema.shape.price,
  discountPercentage: ProductSchema.shape.discountPercentage,
  rating: ProductSchema.shape.rating,
  stock: ProductSchema.shape.stock,
  brand: ProductSchema.shape.brand,
  thumbnail: ProductSchema.shape.thumbnail,
  images: ProductSchema.shape.images,
});

export type UpdateProductResponse = z.infer<typeof UpdateProductResponseSchema>;
