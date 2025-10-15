import React from "react";
import { cn } from "@/lib/utils";
import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { flexRender, type Table } from "@tanstack/react-table";
import { ChevronDown, ChevronUp } from "lucide-react";

// Add proper type for the table prop
interface TableHeaderUiProps<TData> {
  table: Table<TData>;
}

const TableHeaderUi = <TData,>({ table }: TableHeaderUiProps<TData>) => {
  return (
    <TableHeader className='sticky top-0 z-10 bg-card/85 backdrop-blur-sm backdrop-filter'>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id} className='[&>:not(:last-child)]:border-r hover:bg-transparent'>
          {headerGroup.headers.map((header) => {
            return (
              <TableHead key={header.id} style={{ width: `${header.getSize()}px` }} className='h-11'>
                {header.isPlaceholder ? null : header.column.getCanSort() ? (
                  <div
                    className={cn(
                      header.column.getCanSort() &&
                        "flex h-full cursor-pointer select-none items-center justify-between gap-2"
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                    onKeyDown={(e) => {
                      if (header.column.getCanSort() && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        header.column.getToggleSortingHandler()?.(e);
                      }
                    }}
                    tabIndex={header.column.getCanSort() ? 0 : undefined}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{
                      asc: (
                        <ChevronUp
                          className='shrink-0 opacity-60'
                          size={16}
                          strokeWidth={2}
                          aria-hidden='true'
                        />
                      ),
                      desc: (
                        <ChevronDown
                          className='shrink-0 opacity-60'
                          size={16}
                          strokeWidth={2}
                          aria-hidden='true'
                        />
                      ),
                    }[header.column.getIsSorted() as string] ?? null}
                  </div>
                ) : (
                  flexRender(header.column.columnDef.header, header.getContext())
                )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );
};

export default TableHeaderUi;
