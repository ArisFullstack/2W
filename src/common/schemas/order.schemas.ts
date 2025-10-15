import { z } from "zod";

const orderSchema = () =>
  z.object({
    name: z.string().trim().nonempty(),
    phone: z.string().trim().nonempty(),
    email: z.string().email(),
    address: z.string().trim().nonempty(),
    province: z.string().trim().nonempty(),
    district: z.string().trim().nonempty(),
    ward: z.string().optional(),
    note: z.string(),
  });
export { orderSchema };
