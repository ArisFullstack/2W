import { z } from "zod";

const emailSchema = () => z.string().trim().nonempty().email().min(5).max(120);
const passwordSchema = () => z.string().trim().nonempty().min(5).max(255);

const loginSchema = () =>
  z.object({
    email: emailSchema(),
    password: passwordSchema(),
  });

const registerSchema = () =>
  z.object({
    name: z.string().trim().nonempty().min(3).max(120),
    email: emailSchema(),
    phone: z.string().trim().nonempty().min(8).max(10),
    password: passwordSchema(),
  });

export { registerSchema, loginSchema };
