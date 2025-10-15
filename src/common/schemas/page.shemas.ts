import { z } from "zod";

const pageSchema = () =>
  z.object({
    name: z.string().optional(),
    path: z
      .string()
      .nonempty()
      .regex(/^\/[a-zA-Z0-9-_]+(\/[a-zA-Z0-9-_]+)*$/, {
        message:
          "Path must start with '/' and only contain letters, numbers, '-', and '_'. Subdirectories must follow the same rule.",
      }),
    domain: z.string(),
    groupId: z.string().optional(),
    content: z.record(z.any()).optional(),
    edit: z.record(z.any()).optional(),
    seo: z.record(z.any()).optional(),
    status: z.any().optional(),
  });

const pageSchemaPut = () =>
  z.object({
    name: z.string().optional(),
    path: z
      .string()
      .nonempty()
      .regex(/^\/[a-zA-Z0-9-_]+(\/[a-zA-Z0-9-_]+)*$/, {
        message:
          "Path must start with '/' and only contain letters, numbers, '-', and '_'. Subdirectories must follow the same rule.",
      }),
    domain: z.string(),
    groupId: z.string().optional(),
    content: z.record(z.any()).optional(),
    edit: z.record(z.any()).optional(),
    seo: z.record(z.any()).optional(),
    status: z.any().optional(),
  });

const groupPagechema = () =>
  z.object({
    name: z.string().nonempty(),
    path: z
      .string()
      .nonempty()
      .regex(/^\/[a-zA-Z0-9-_]+(\/[a-zA-Z0-9-_]+)*$/, {
        message:
          "Path must start with '/' and only contain letters, numbers, '-', and '_'. Subdirectories must follow the same rule.",
      }),
  });

export { pageSchema, pageSchemaPut, groupPagechema };
