import React from "react";
import { pathnames } from "@/common/configs/pathnames";
import Script from "@/components/custom/others/Script";
import { getPageApi, getSeoApi } from "@/common/api/page.api";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import StatusPage from "@/components/pages/Status";
import env from "@/common/configs/env";
import { Metadata } from "next";

const DEFINED_ROUTES = new Set(Object.keys(pathnames));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const headersList = await headers();
  const name = (await params).slug;
  const host = headersList.get("host");

  const pathName = `/${name.join("/")}`;

  const data = await getSeoApi(pathName, host as string); // host as string
  const seo = data?.seo;

  return {
    title: seo.title ?? seo.socialTitle ?? data.name,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.socialTitle || seo.title || data.name,
      description: seo.socialDescription || seo.description,
      images: seo.socialImage ? [{ url: seo.socialImage, width: 1200, height: 630 }] : [],
      url: `${env.HOST}${pathName}`,
      siteName: data.name,
      type: "website",
      locale: "vi_VN",
    },
    icons: {
      icon: {
        url: `${env.HOST}${seo.favicon}`,
        type: "image/webp",
        rel: "icon",
      },
    },
  };
}

const CatchContent = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
  const name = (await params).slug;
  const pathName = `/${name.join("/")}`;
  const headersList = await headers();
  const host = headersList.get("host");

  if (!DEFINED_ROUTES.has(pathName)) {
    const data = await getPageApi(pathName, host as string);
    const content = data?.content;

    if (content == "DRAFT") {
      return (
        <StatusPage title='Trang Đang Ở Chế Độ Nháp!' description='Vui lòng cập nhập và quay lại sau' />
      );
    }

    if (!content) {
      return notFound();
    }

    return (
      <>
        {content?.html ? (
          <>
            <style dangerouslySetInnerHTML={{ __html: content?.css }} />
            <div dangerouslySetInnerHTML={{ __html: content?.html }} />
            <Script script={content?.js} />
          </>
        ) : (
          <StatusPage title='Trang trống!' description='Vui lòng cập nhập và quay lại sau' />
        )}
      </>
    );
  }

  return notFound();
};

export default CatchContent;
