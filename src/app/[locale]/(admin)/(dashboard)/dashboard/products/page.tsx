"use client";

import DialogUi from "@/components/custom/dialog/DialogUi";
import TableUi from "@/components/custom/table/TableUi";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { formatDateTime } from "@/lib/format";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import FormAdd from "./FormAdd";
import FormAddGroup from "./FormAddGroup";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { delProductApi, listGroupProductApi, listProductApi } from "@/common/api/product.api";
import { usePathname, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import FormEdit from "./FormEdit";
import DrawerUi from "@/components/custom/dialog/DrawerUi";

const Products = () => {
  const trF = useTranslations("COMPONENTS.FORM.FIELD");
  const [addProduct, setAddProduct] = React.useState(false);
  const [addGroup, setAddGroup] = React.useState(false);
  const [editProduct, setEditProduct] = React.useState(false);
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "";
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const [editData, setEditData] = useState();
  const { data } = useQuery({
    queryKey: ["groupProduct"],
    queryFn: () => listGroupProductApi(),
  });

  const columns: ColumnDef<any>[] = [
    {
      header: trF("NAME"),
      accessorKey: "name",
    },
    {
      header: trF("PATH"),
      accessorKey: "path",
    },
    {
      header: trF("DESCRIPTION"),
      accessorKey: "description",
    },
    // {
    //   header: trF("CATEGORY"),
    //   accessorKey: "category.name",
    // },
    {
      header: trF("PRICE"),
      accessorKey: "price",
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

  const handleDeletePage = async (id: string) => {
    await delProductApi(id).then((data: any) => {
      toast.success(data.message);
    });
    queryClient.invalidateQueries({ queryKey: [`${pathname}`] });
  };

  return (
    <>
      <TableUi<any>
        columns={columns}
        fetchData={(options) => listProductApi(options, domain)}
        actions={
          <>
            <Button onClick={() => setAddGroup(true)}>Thêm nhóm</Button>
            <Button onClick={() => setAddProduct(true)}>Thêm sản phẩm</Button>
          </>
        }
        edit={(row) => (
          <>
            <DropdownMenuItem
              onClick={() => {
                setEditProduct(true);
                setEditData(row.original);
              }}
            >
              <Pencil /> Chỉnh sửa
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => handleDeletePage(row.original.id)}>
              <Trash2 />
              Xóa sản phẩm
            </DropdownMenuItem>
          </>
        )}
      />

      <DialogUi title={"Thêm nhóm"} open={addGroup} setOpen={setAddGroup}>
        <FormAddGroup setOpen={setAddGroup} />
      </DialogUi>

      <DialogUi title={"Thêm sản phẩm"} open={addProduct} setOpen={setAddProduct}>
        <FormAdd group={data} setOpen={setAddProduct} />
      </DialogUi>

      <DrawerUi
        title={"Chỉnh sửa sản phẩm"}
        open={editProduct}
        setOpen={setEditProduct}
        direction='right'
      >
        <div className='px-4'>
          <FormEdit defaultValue={editData} group={data} setOpen={setEditProduct} />
        </div>
      </DrawerUi>
    </>
  );
};

export default Products;
