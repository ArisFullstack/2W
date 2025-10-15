import { getPageApi, getSeoApi } from "@/common/api/page.api";
import { headers } from "next/headers";
import env from "@/common/configs/env";
import { Metadata } from "next";
import Script from "@/components/custom/others/Script";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get("host");
  const pathName = `/trang-chu`;
  const data = await getSeoApi(pathName, host as string); // host as string
  const seo = data?.seo;

  return {
    title: seo?.title ?? seo?.socialTitle ?? data?.name,
    description: seo?.description,
    keywords: seo?.keywords,
    openGraph: {
      title: seo?.socialTitle || seo?.title || data?.name,
      description: seo?.socialDescription || seo?.description,
      images: seo?.socialImage ? [{ url: seo?.socialImage, width: 1200, height: 630 }] : [],
      url: `${env?.HOST}${pathName}`,
      siteName: data?.name,
      type: "website",
      locale: "vi_VN",
    },
    icons: {
      icon: {
        url: `${env?.HOST}${seo?.favicon}`,
        type: "image/webp",
        rel: "icon",
      },
    },
  };
}

const page = async () => {
  const headersList = await headers();
  const host = headersList.get("host");

  const data = await getPageApi("/trang-chu", host as string); //host as string
  const content = data?.content;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: content?.css }} />
      <div dangerouslySetInnerHTML={{ __html: content?.html }} />
      <Script script={content?.js} />
    </>
  );
};

export default page;
