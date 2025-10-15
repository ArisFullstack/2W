import { getLayoutApi } from "@/common/api/page.api";
import GrapesJs from "@/components/custom/editor/GrapeJs";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import React from "react";

export default async function Layout({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const path = ["layout"];
  const { domain } = await searchParams;
  const cookie = await cookies();
  const data = await getLayoutApi(domain as string, cookie.toString());

  if (!domain) {
    return notFound();
  }

  return (
    <GrapesJs domain={domain as string} name='Global Layout' path={path} data={data} type='layout' />
  );
}
