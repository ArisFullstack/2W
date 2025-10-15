import maxmind, { AsnResponse, CityResponse } from "maxmind";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const lookupCity = await maxmind.open<CityResponse>("./src/common/data/ip/GeoLite2-City.mmdb");
  const lookupASN = await maxmind.open<AsnResponse>("./src/common/data/ip/GeoLite2-ASN.mmdb");

  const ip = request?.nextUrl?.searchParams.get("ip") || request?.headers.get("x-forwarded-for") || "";

  return Response.json({
    message: {
      City: lookupCity.get(ip),
      ASN: lookupASN.get(ip)?.autonomous_system_organization,
    },
  });
}
