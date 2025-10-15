import API from "@/common/configs/api";
import env from "@/common/configs/env";
import { getSeoApi } from "@/common/api/page.api";
import { formatTextCapitalize } from "@/lib/format";
import GrapesJs from "@/components/custom/editor/GrapeJs";
import { Metadata } from "next";
import { cookies, headers } from "next/headers";

type Data = {
  name: string;
  edit: object;
};

// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ slug: string[] }>;
// }): Promise<Metadata> {
//   const headersList = await headers();
//   const name = (await params).slug;
//   const host = headersList.get("host");
//   const pathName = `/${name.join("/")}`;

//   const data = await getSeoApi(pathName, host as string); // host as string
//   const seo = data?.seo;

//   return {
//     title: formatTextCapitalize(seo.title ?? seo.socialTitle ?? data.name),
//     description: seo.description,
//     keywords: seo.keywords,
//     openGraph: {
//       title: formatTextCapitalize(seo.socialTitle || seo.title || data.name),
//       description: seo.socialDescription || seo.description,
//       images: seo.socialImage ? [{ url: seo.socialImage, width: 1200, height: 630 }] : [],
//       url: `${env.HOST}${pathName}`,
//       siteName: data.name,
//       type: "website",
//       locale: "vi_VN",
//     },
//     icons: {
//       icon: {
//         url: `${env.HOST}${seo.favicon}`,
//         type: "image/webp",
//         rel: "icon",
//       },
//     },
//   };
// }

export default async function CatchAllEdit({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const path = (await params).slug;
  const cookie = await cookies();
  const pathName = `/${path.join("/")}`;
  const domain = searchParams.domain;

  const data: Data = await API.get(`/pages?domain=${domain}&type=edit&path=${pathName}`, {
    headers: { Cookie: cookie.toString() },
  });

  return (
    <>
      <GrapesJs domain={domain as string} name={data.name} path={path} data={data?.edit} type='page' />
    </>
  );
}
