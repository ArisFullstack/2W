const getFirstLetter = (str: string) => {
  const match = str.trim().match(/\S+$/); // Tìm từ cuối cùng
  return match ? match[0][0].toUpperCase() : "";
};

const formatVND = (amount: number) => {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
};

const formatPriceSale = (price: number, sale: number) => {
  return price - (price * sale) / 100;
};

const formatTextCapitalize = (str: string) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (date: string) => {
  const formatter = new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });

  const parts = formatter.formatToParts(new Date(date));

  return `${parts.find((p) => p.type === "day")?.value}/${
    parts.find((p) => p.type === "month")?.value
  }/${parts.find((p) => p.type === "year")?.value}`;
};

const formatDateTime = (date: string) => {
  const formatter = new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  });

  const parts = formatter.formatToParts(new Date(date));

  const time = `${parts.find((p) => p.type === "hour")?.value}:${
    parts.find((p) => p.type === "minute")?.value
  }:${parts.find((p) => p.type === "second")?.value}`;
  const dateStr = `${parts.find((p) => p.type === "day")?.value}/${
    parts.find((p) => p.type === "month")?.value
  }/${parts.find((p) => p.type === "year")?.value}`;

  return `${time} - ${dateStr}`;
};

const formatTime = (date: string) => {
  const formatter = new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  });

  const parts = formatter.formatToParts(new Date(date));

  return `${parts.find((p) => p.type === "hour")?.value}:${
    parts.find((p) => p.type === "minute")?.value
  }:${parts.find((p) => p.type === "second")?.value}`;
};

export {
  getFirstLetter,
  formatTextCapitalize,
  formatPriceSale,
  formatTime,
  formatDate,
  formatDateTime,
  formatVND,
};
