"use client";

import React, { useState } from "react";
import TableUi from "@/components/custom/table/TableUi";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import DialogUi from "@/components/custom/dialog/DialogUi";
import { Button } from "@/components/ui/button";
import { Copy, CopyIcon, Eye, FilePen, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import API from "@/common/configs/api";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useSearchParams } from "next/navigation";
import DrawerUi from "@/components/custom/dialog/DrawerUi";

import { formatDateTime } from "@/lib/format";

// import FormAddGroup from "./FormAddGroup";
import FormAdd from "./FormAdd";
import FormEdit from "./FormEdit";

import { delPageApi, listGroupApi, listPageApi } from "@/common/api/page.api";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RiCheckLine } from "@remixicon/react";
import FormAddGroup from "./FormAddGroup";

interface Group {
  id: string;
  name: string;
  path: string;
  createdAt: string;
  updatedAt: string;
}

interface Page {
  id: string;
  name: string;
  path: string;
  group: Group;
  status: string;
  views: string;
  createdAt: string;
  updatedAt: string;
}

const Pages = () => {
  const t = useTranslations("PAGES.ADMIN.PAGE");
  const trF = useTranslations("COMPONENTS.FORM.FIELD");
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "";

  const [edit, setEdit] = useState(false);
  const [action, setAction] = useState({
    open: false,
    type: "",
  });
  const [editData, setEditData] = useState();

  const columns: ColumnDef<Page>[] = [
    {
      header: trF("NAME"),
      accessorKey: "name",
      enableHiding: false,
      cell: ({ row }) => {
        return (
          <div className='max-w-72 truncate whitespace-nowrap overflow-hidden'>
            {row.getValue("name")}
          </div>
        );
      },
    },
    {
      header: trF("PATH"),
      accessorKey: "path",
      cell: ({ row }) => {
        const path = row.getValue("path") as string;
        const group = row?.original?.group;
        const handleCopy = () => {
          navigator.clipboard.writeText(path);
          toast.success("Copied to clipboard!");
        };

        return (
          <div className='flex justify-between items-center gap-2 truncate whitespace-nowrap overflow-hidden'>
            <span className='truncate'>{group ? `${group.path}${path}` : path}</span>
            <CopyIcon className='text-primary' onClick={handleCopy} size={16} aria-hidden='true' />
          </div>
        );
      },
    },

    {
      header: trF("GROUP"),
      accessorFn: (row) => row?.group?.name,
    },
    {
      header: trF("VIEW"),
      accessorKey: "views",
    },
    {
      header: trF("STATUS"),
      accessorKey: "status",
      cell: ({ row }) => (
        <div className='flex items-center h-full'>
          <Badge
            variant='outline'
            className={cn(
              "gap-1 py-0.5 px-2 text-sm",
              row.original.status === "DRAFT" ? "text-muted-foreground" : "text-primary"
            )}
          >
            {row.original.status === "PUBLISHED" && (
              <RiCheckLine className='text-primary' size={14} aria-hidden='true' />
            )}
            {row.original.status === "DRAFT" && "- "}
            {row.original.status}
          </Badge>
        </div>
      ),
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

  const { data, isLoading } = useQuery({
    queryKey: ["group", pathname],
    queryFn: () =>
      listGroupApi({
        pageIndex: 0,
        pageSize: 9999,
        search: "",
      }),
  });

  const handleDeletePage = async (id: string) => {
    await delPageApi(id).then((data: any) => {
      toast.success(data.message);
    });
    queryClient.invalidateQueries({ queryKey: [`${pathname}`] });
  };

  const handleCopyPage = async (id: string) => {
    await API.post(`/pages/copy?id=${id}`).then(() => {
      toast.success("Pages deleted successfully");
    });
    queryClient.invalidateQueries({ queryKey: [`${pathname}`] });
  };

  return (
    <>
      <TableUi<Page>
        columns={columns}
        fetchData={(options) => listPageApi(options, domain)}
        actions={
          <>
            <Button
              onClick={() =>
                setAction({
                  open: true,
                  type: "group",
                })
              }
              variant='outline'
            >
              <Plus /> {t("ACTION.ADD_GROUP")}
            </Button>

            <Button
              loading={isLoading}
              onClick={() => {
                setAction({
                  open: true,
                  type: "page",
                });
              }}
              variant='outline'
            >
              <Plus /> {t("ACTION.ADD")}
            </Button>
          </>
        }
        edit={(row) => (
          <>
            <DropdownMenuItem
              disabled={row.original.path === "/trang-chu"}
              onClick={() => {
                setEdit(true);
                setEditData(row.original);
              }}
            >
              <Pencil /> {t("ACTION.EDIT_INFO")}
            </DropdownMenuItem>
            <Link
              target='_blank'
              href={
                row.original.path === "/trang-chu"
                  ? `https://${row.original.domain}/`
                  : `https://${row.original.domain}${row.original.path}`
              }
            >
              <DropdownMenuItem>
                <Eye /> {t("ACTION.SEE")}
              </DropdownMenuItem>
            </Link>
            <Link target='_blank' href={`/editor${row.original.path}?domain=${row.original.domain}`}>
              <DropdownMenuItem>
                <FilePen /> {t("ACTION.EDIT")}
              </DropdownMenuItem>
            </Link>
            <DropdownMenuItem onClick={() => handleCopyPage(row.original.id)}>
              <Copy /> {t("ACTION.COPY")}
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={row.original.path === "/trang-chu"}
              onClick={() => handleDeletePage(row.original.id)}
            >
              <Trash2 /> {t("ACTION.DELETE")}
            </DropdownMenuItem>
          </>
        )}
      />

      <DrawerUi title={t("ACTION.EDIT_INFO")} open={edit} setOpen={setEdit} direction='right'>
        <div className='px-4'>
          <FormEdit defaultValue={editData} group={data?.rows} setOpen={setEdit} />
        </div>
      </DrawerUi>

      <DialogUi
        title={action.type === "group" ? t("ACTION.ADD_GROUP") : t("ACTION.ADD")}
        open={action.open}
        setOpen={(open) => setAction({ open, type: action.type })}
      >
        {action.type === "group" ? (
          <FormAddGroup setOpen={setAction} />
        ) : (
          <FormAdd group={data?.rows} setOpen={setAction} />
        )}
      </DialogUi>
    </>
  );
};

export default Pages;
