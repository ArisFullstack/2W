"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Row,
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  PaginationState,
  VisibilityState,
  getSortedRowModel,
  SortingState,
  getPaginationRowModel,
  ColumnFiltersState,
  getFilteredRowModel,
  getFacetedUniqueValues,
} from "@tanstack/react-table";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { debounce } from "lodash";
import { Columns3, Ellipsis, ListFilter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";

import { DropdownMenuGroup } from "@radix-ui/react-dropdown-menu";
import TableHeaderUi from "./TableHeader";
import TableBodyUi from "./TableBody";
import { Table } from "@/components/ui/table";
import TableFooterUi from "./TableFooter";

export interface TableDataResponse<T> {
  rows: T[];
  rowCount: number;
}

export interface FetchDataOptions {
  pageIndex: number;
  pageSize: number;
  search: string;
}

interface ReusableDataTableProps<T> {
  columns: ColumnDef<T>[];
  searchMode?: boolean;
  actions?: React.ReactNode;
  edit?: (row: Row<any>) => React.ReactNode;
  fetchData: (options: FetchDataOptions) => Promise<TableDataResponse<T>>;
  pageSizeOptions?: number[];
  defaultPageSize?: number;
}

export default function TableUi<T>({
  edit,
  columns,
  actions,
  fetchData,
  searchMode = true,
  defaultPageSize = 10,
  pageSizeOptions = [10, 20, 30, 40, 50, 100],
}: ReusableDataTableProps<T>) {
  const pathname = usePathname();
  const t = useTranslations("COMPONENTS.TABLE");
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: defaultPageSize,
  });

  // Reset to first page when search query changes
  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      pageIndex: 0,
    }));
  }, [debouncedSearchQuery]);

  // Debounced search function
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      setDebouncedSearchQuery(query);
    }, 300),
    []
  );

  // Update search query with debounce
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    debouncedSearch(e.target.value);
  };

  const { data, isFetching, isFetched } = useQuery({
    queryKey: [pathname, pagination, debouncedSearchQuery],
    queryFn: () =>
      fetchData({
        pageIndex: pagination.pageIndex,
        pageSize: pagination.pageSize,
        search: debouncedSearchQuery,
      }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  // Initialize table
  const table = useReactTable({
    data: data?.rows ?? [],
    columns: [
      ...columns,
      ...(edit
        ? [
            {
              id: "edit",
              header: () => <div className='text-center'>{t("EDIT")}</div>,
              cell: ({ row }: { row: Row<any> }) => (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className='flex justify-center'>
                      <Button
                        size='icon'
                        variant='ghost'
                        className='shadow-none size-8'
                        aria-label='Edit item'
                      >
                        <Ellipsis size={16} strokeWidth={2} aria-hidden='true' />
                      </Button>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuGroup className='flex flex-col gap-1'>{edit(row)}</DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              ),
              minSize: 5,
              maxSize: 10,
              enableSorting: false,
              enableHiding: false,
            },
          ]
        : []),
    ],
    rowCount: data?.rowCount,
    state: {
      sorting,
      pagination,
      columnFilters,
      columnVisibility,
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    enableSortingRemoval: false,
    manualPagination: true,
    debugTable: false,
  });

  return (
    <div className='space-y-4'>
      {/* Search & Action */}
      <div className='flex flex-wrap items-center justify-between  max-sm:justify-center gap-4'>
        <div className='flex items-center gap-4'>
          {/* {searchMode && (
            <div className='relative'>
              <Input
                type='search'
                value={searchQuery}
                onChange={handleSearchChange}
                className={"peer min-w-60 ps-9"}
                placeholder={t("SEARCH")}
                aria-label={t("SEARCH")}
              />
              <div className='pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50'>
                <ListFilter size={16} strokeWidth={2} aria-hidden='true' />
              </div>
            </div>
          )} */}

          {/* Toggle columns visibility */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline'>
                <Columns3
                  className='-ms-1 me-2 opacity-60'
                  size={16}
                  strokeWidth={2}
                  aria-hidden='true'
                />
                {t("SHOW")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='center'>
              <DropdownMenuLabel className='text-center'>{t("HIDE_SHOW")}</DropdownMenuLabel>
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className='capitalize'
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) => {
                        column.toggleVisibility(!!value);
                        localStorage.setItem(
                          `${pathname.split("/").pop()}-columnVisibility`,
                          JSON.stringify({ ...columnVisibility, [column.id]: value })
                        );
                      }}
                      onSelect={(event) => event.preventDefault()}
                    >
                      {flexRender(column.columnDef.header, column as any)}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Action Button */}
        <div className='flex items-center gap-4'>{actions}</div>
      </div>

      {/* Table */}
      <div className='[&>div]:max-h-[calc(100dvh-10.2rem)] w-full rounded-lg overflow-clip border bg-card'>
        <Table className='border-separate border-spacing-0 [&_td]:border-border [&_tfoot_td]:border-t [&_th]:border-b [&_th]:border-border [&_tr:not(:last-child)_td]:border-b [&_tr]:border-none'>
          <TableHeaderUi table={table} />
          <TableBodyUi loading={isFetched} table={table} />

          {table.getRowModel().rows.length != 0 && (
            <TableFooterUi
              table={table}
              isFetching={isFetching}
              searchQuery={searchQuery}
              rowCount={data?.rowCount}
              pageSizeOptions={pageSizeOptions}
            />
          )}
        </Table>
      </div>
    </div>
  );
}
