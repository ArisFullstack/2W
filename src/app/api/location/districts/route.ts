import { withErrorHandling } from "@/common/middleware/error.middleware";
import districts from "@/common/data/location/districts.json";
import { naturalSortVietnamese } from "../../_global/sort";

export const GET = withErrorHandling(async (req) => {
  const { searchParams } = new URL(req.url);
  const provinceCode = searchParams.get("province_code");

  let filteredDistricts = districts;

  if (provinceCode) {
    filteredDistricts = districts.filter(
      (district) => district.province_code === parseInt(provinceCode)
    );
  }

  // Sắp xếp quận/huyện theo tên với natural sorting
  const sortedDistricts = [...filteredDistricts].sort((a, b) => naturalSortVietnamese(a.name, b.name));

  return Response.json(sortedDistricts);
});
