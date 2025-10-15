import { withErrorHandling } from "@/common/middleware/error.middleware";
import wards from "@/common/data/location/wards.json";
import { naturalSortVietnamese } from "../../_global/sort";

export const GET = withErrorHandling(async (req) => {
  const { searchParams } = new URL(req.url);
  const districtCode = searchParams.get("district_code");

  let filteredWards = wards;

  if (districtCode) {
    filteredWards = wards.filter((ward) => ward.district_code === parseInt(districtCode));
  }

  // Sắp xếp phường/xã theo tên với natural sorting
  const sortedWards = [...filteredWards].sort((a, b) => naturalSortVietnamese(a.name, b.name));

  return Response.json(sortedWards);
});
