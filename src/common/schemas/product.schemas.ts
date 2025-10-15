import { z } from "zod";

const productSchema = () =>
  z.object({
    name: z.string().nonempty(),
    path: z.string().nonempty(),
    description: z.string(),
    categoryId: z.string().optional(),
    price: z.string(),
    image: z.string(),
    domain: z.string().nonempty(),
  });

export { productSchema };
