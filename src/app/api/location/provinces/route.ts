import { withErrorHandling } from "@/common/middleware/error.middleware";
import provinces from "@/common/data/location/provinces.json";

export const GET = withErrorHandling(async () => {
  const sortedProvinces = [...provinces].sort((a, b) => a.name.localeCompare(b.name, "vi"));
  return Response.json(sortedProvinces);
});
