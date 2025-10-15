function naturalSortVietnamese(a: string, b: string) {
  // Tìm và trích xuất các số trong chuỗi
  const numRegex = /(\d+)|(\D+)/g;
  const aMatches = a.match(numRegex) || [];
  const bMatches = b.match(numRegex) || [];

  for (let i = 0; i < Math.min(aMatches.length, bMatches.length); i++) {
    // Kiểm tra xem phần tử hiện tại có phải là số không
    const aIsNum = !isNaN(Number(aMatches[i]));
    const bIsNum = !isNaN(Number(bMatches[i]));

    // Nếu cả hai đều là số, so sánh số học
    if (aIsNum && bIsNum) {
      const diff = parseInt(aMatches[i]) - parseInt(bMatches[i]);
      if (diff !== 0) return diff;
    }
    // Nếu chỉ một trong hai là số, số luôn đến sau (không thực sự cần thiết ở đây)
    else if (aIsNum !== bIsNum) {
      return aIsNum ? 1 : -1;
    }
    // Nếu cả hai không phải là số, so sánh theo từ điển tiếng Việt
    else {
      const diff = aMatches[i].localeCompare(bMatches[i], "vi");
      if (diff !== 0) return diff;
    }
  }

  // Nếu một chuỗi là tiền tố của chuỗi kia
  return aMatches.length - bMatches.length;
}

export { naturalSortVietnamese };
