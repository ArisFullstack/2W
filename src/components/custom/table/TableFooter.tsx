"use client";
import React from "react";
import { TableFooter, TableRow, TableCell } from "@/components/ui/table";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, LoaderCircleIcon } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { usePagination } from "@/hooks/use-pagination";

interface TableFooterUiProps<T> {
  table: Table<T>;
  isFetching: boolean;
  searchQuery: string;
  rowCount?: number;
  pageSizeOptions?: number[];
}

export default function TableFooterUi<T>({
  table,
  isFetching,
  searchQuery,
  rowCount = 0,
  pageSizeOptions = [10, 20, 30, 40, 50, 100],
}: TableFooterUiProps<T>) {
  const t = useTranslations("COMPONENTS.TABLE");
  const pagination = table.getState().pagination;
  const totalPages = table.getPageCount();

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: pagination.pageIndex + 1,
    totalPages,
    paginationItemsToDisplay: 5,
  });

  if (table.getRowModel().rows.length === 0) return null;

  return (
    <TableFooter className='sticky !bottom-0 bg-card/90 backdrop-blur-sm backdrop-filter'>
      <TableRow className='hover:bg-transparent'>
        <TableCell colSpan={table.getAllColumns().length}>
          <div className='flex items-center justify-between gap-3 max-sm:flex-col'>
            {/* Info */}
            <p className='flex-1 whitespace-nowrap text-sm text-muted-foreground' aria-live='polite'>
              {searchQuery && isFetching ? (
                <LoaderCircleIcon className='animate-spin' size={16} aria-hidden='true' />
              ) : searchQuery ? (
                t.rich("SHOW_INFO", {
                  data: table.getRowModel().rows.length,
                  total: rowCount,
                  edit: (chunks) => <span className='text-foreground'>{chunks}</span>,
                })
              ) : (
                t.rich("SHOW_COUNT", {
                  count: rowCount,
                  edit: (chunks) => <span className='text-foreground'>{chunks}</span>,
                })
              )}
            </p>

            {/* Pagination */}
            <div className='grow'>
              <Pagination>
                <PaginationContent>
                  <PaginationItem className='flex gap-1'>
                    <Button
                      size='icon'
                      variant='pagination'
                      onClick={() => table.firstPage()}
                      disabled={!table.getCanPreviousPage()}
                      aria-label='Go to first page'
                    >
                      <ChevronFirst size={16} />
                    </Button>
                    <Button
                      size='icon'
                      variant='pagination'
                      onClick={() => table.previousPage()}
                      disabled={!table.getCanPreviousPage()}
                      aria-label='Go to previous page'
                    >
                      <ChevronLeft size={16} />
                    </Button>
                  </PaginationItem>

                  {showLeftEllipsis && (
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )}

                  {pages.map((page) => {
                    const isActive = page === pagination.pageIndex + 1;
                    return (
                      <PaginationItem key={page}>
                        <Button
                          size='icon'
                          variant={isActive ? "secondary" : "ghost"}
                          onClick={() => table.setPageIndex(page - 1)}
                          aria-current={isActive ? "page" : undefined}
                        >
                          <div className={isActive ? "text-primary" : ""}>{page}</div>
                        </Button>
                      </PaginationItem>
                    );
                  })}

                  {showRightEllipsis && (
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )}

                  <PaginationItem className='flex gap-1'>
                    <Button
                      size='icon'
                      variant='pagination'
                      onClick={() => table.nextPage()}
                      disabled={!table.getCanNextPage()}
                      aria-label='Go to next page'
                    >
                      <ChevronRight size={16} />
                    </Button>
                    <Button
                      size='icon'
                      variant='pagination'
                      onClick={() => table.lastPage()}
                      disabled={!table.getCanNextPage()}
                      aria-label='Go to last page'
                    >
                      <ChevronLast size={16} />
                    </Button>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>

            {/* Page info + size selector */}
            <div className='flex flex-1 items-center gap-4 justify-end'>
              <p className='whitespace-nowrap text-sm text-muted-foreground' aria-live='polite'>
                {t.rich("SHOW_PAGE", {
                  page: pagination.pageIndex + 1,
                  total: totalPages,
                  edit: (chunks) => <span className='text-foreground'>{chunks}</span>,
                })}
              </p>

              <Select
                value={pagination.pageSize.toString()}
                onValueChange={(value) => table.setPageSize(Number(value))}
              >
                <SelectTrigger id='results-per-page' className='w-fit whitespace-nowrap'>
                  <SelectValue placeholder='Select number of results' />
                </SelectTrigger>
                <SelectContent>
                  {pageSizeOptions.map((size) => (
                    <SelectItem key={size} value={size.toString()}>
                      {size} / <span className='lowercase'>{t("PAGE")}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </TableCell>
      </TableRow>
    </TableFooter>
  );
}
