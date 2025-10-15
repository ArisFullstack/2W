type UsePaginationProps = {
  currentPage: number;
  totalPages: number;
  paginationItemsToDisplay: number;
};

type UsePaginationReturn = {
  pages: number[];
  showLeftEllipsis: boolean;
  showRightEllipsis: boolean;
};

export function usePagination({
  currentPage,
  totalPages,
  paginationItemsToDisplay,
}: UsePaginationProps): UsePaginationReturn {
  const shouldShowEllipsis = totalPages > paginationItemsToDisplay;

  const showLeftEllipsis = shouldShowEllipsis && currentPage > Math.ceil(paginationItemsToDisplay / 2);

  const showRightEllipsis =
    shouldShowEllipsis && currentPage < totalPages - Math.floor(paginationItemsToDisplay / 2);

  function calculatePaginationRange(): number[] {
    if (totalPages <= paginationItemsToDisplay) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfDisplay = Math.floor(paginationItemsToDisplay / 2);
    let start = currentPage - halfDisplay;
    let end = currentPage + halfDisplay;

    if (start < 1) {
      start = 1;
      end = paginationItemsToDisplay;
    }

    if (end > totalPages) {
      end = totalPages;
      start = totalPages - paginationItemsToDisplay + 1;
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  const pages = calculatePaginationRange();

  return {
    pages,
    showLeftEllipsis,
    showRightEllipsis,
  };
}
