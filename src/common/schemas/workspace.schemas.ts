import { z } from "zod";

const workSpaceSchema = () =>
  z.object({
    name: z.string(),
    domain: z.string(),
  });

export { workSpaceSchema };
