import { listPageGroupApi } from "@/common/api/page.api";
import Pages from "@/components/custom/product/Pages";
import { headers } from "next/headers";
import React from "react";

const Group = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  const name = (await params).slug;
  const headersList = await headers();
  const group = `/${name.join("/")}`;
  const host = headersList.get("host");

  const { page, limit } = await searchParams;
  const pages = await listPageGroupApi(group, host as string, Number(page), Number(limit));

  return (
    <div className='max-md:mb-4 md:mb-6 max-md:px-4 md:px-6 max-md:mt-24 md:mt-26'>
      <Pages pages={pages} />
    </div>
  );
};

export default Group;
