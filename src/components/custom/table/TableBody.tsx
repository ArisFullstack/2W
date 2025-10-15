import React from "react";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { flexRender, Table } from "@tanstack/react-table";
import { P } from "@/components/ui/typography";
import Loading from "../others/Loading";

interface TableHeaderUiProps<TData> {
  table: Table<TData>;
  loading?: boolean;
}
const TableBodyUi = <TData,>({ table, loading }: TableHeaderUiProps<TData>) => {
  return (
    <TableBody>
      {table.getRowModel().rows?.length ? (
        table.getRowModel().rows.map((row) => (
          <TableRow
            className='[&>:not(:last-child)]:border-r'
            key={row.id}
            data-state={row.getIsSelected() && "selected"}
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id} className='last:py-0'>
                {flexRender(cell?.column?.columnDef?.cell, cell?.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={table.getAllColumns().length} className='h-60 text-center [&>svg]:mx-auto'>
            {!loading ? <Loading /> : <P>No results</P>}
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  );
};

export default TableBodyUi;
