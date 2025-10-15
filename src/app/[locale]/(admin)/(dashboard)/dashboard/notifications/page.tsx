"use client";

import React from "react";
import TableUi from "@/components/custom/table/TableUi";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { formatDateTime } from "@/lib/format";
import { listUserApi } from "@/common/api/user.api";
import { RiVerifiedBadgeFill } from "@remixicon/react";
import { cn } from "@/lib/utils";

interface Page {
  id: string;
  name: string;
  email: string;
  verified: boolean;
  role: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

const Pages = () => {
  const trF = useTranslations("COMPONENTS.FORM.FIELD");

  const columns: ColumnDef<Page>[] = [
    {
      header: trF("TITLE"),
      accessorKey: "title",
      enableHiding: false,
    },
    {
      header: trF("EMAIL"),
      accessorKey: "message",
    },
    {
      header: "Verified",
      accessorKey: "hidden",
      cell: ({ row }) => (
        <div>
          <span className='sr-only'>{row.original.verified ? "Verified" : "Not Verified"}</span>
          <RiVerifiedBadgeFill
            size={20}
            className={cn(row.original.verified ? "fill-emerald-600" : "fill-muted-foreground/50")}
            aria-hidden='true'
          />
        </div>
      ),
      size: 90,
    },
    {
      header: trF("CREATED_AT"),
      accessorFn: (row) => formatDateTime(row.createdAt),
    },
    {
      header: trF("UPDATED_AT"),
      accessorFn: (row) => formatDateTime(row.updatedAt),
    },
  ];

  return (
    <>
      <TableUi<Page> columns={columns} fetchData={listUserApi} />
    </>
  );
};

export default Pages;
