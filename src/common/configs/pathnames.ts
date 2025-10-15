const publicRoutes = ["/"];
const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

const pathnames = {
  "/": "/",
  // auth
  "/login": {
    en: "/login",
    vi: "/dang-nhap",
  },

  "/register": {
    en: "/register",
    vi: "/dang-ky",
  },

  "/password/forgot": {
    en: "/password/forgot",
    vi: "/mat-khau/quen",
  },

  "/password/reset": {
    en: "/password/reset",
    vi: "/mat-khau/thiet-lap-lai",
  },

  // user
  "/user/info": {
    en: "/user/info",
    vi: "/nguoi-dung/thong-tin",
  },

  "/user/courses": {
    en: "/user/courses",
    vi: "/nguoi-dung/khoa-hoc",
  },

  "/user/history": {
    en: "/user/history",
    vi: "/nguoi-dung/lich-su-khoa-hoc",
  },

  "/user/orders": {
    en: "/user/orders",
    vi: "/nguoi-dung/don-hang",
  },

  "/user/notifications": {
    en: "/user/notifications",
    vi: "/nguoi-dung/thong-bao",
  },

  "/user/password": {
    en: "/user/password_and_security",
    vi: "/nguoi-dung/mat-khau-va-bao-mat",
  },

  // dashboard
  "/dashboard": {
    en: "/dashboard",
    vi: "/ban-dieu-khien",
  },
  "/dashboard/products": {
    en: "/dashboard/products",
    vi: "/ban-dieu-khien/san-pham",
  },
  "/dashboard/users": {
    en: "/dashboard/users",
    vi: "/ban-dieu-khien/nguoi-dung",
  },
  "/dashboard/settings": {
    en: "/dashboard/settings",
    vi: "/ban-dieu-khien/cai-dat",
  },
  "/dashboard/traffic": {
    en: "/dashboard/traffic",
    vi: "/ban-dieu-khien/luu-luong-truy-cap",
  },
  "/dashboard/orders": {
    en: "/dashboard/orders",
    vi: "/ban-dieu-khien/don-hang",
  },
  "/dashboard/courses": {
    en: "/dashboard/courses",
    vi: "/ban-dieu-khien/khoa-hoc",
  },
  "/dashboard/contacts": {
    en: "/dashboard/contacts",
    vi: "/ban-dieu-khien/lien-he",
  },
  "/dashboard/notifications": {
    en: "/dashboard/notifications",
    vi: "/ban-dieu-khien/thong-bao",
  },
  // website
  "/website/pages": {
    en: "/website/pages",
    vi: "/trang-web/bai-viet",
  },
  "/editor/layout": {
    en: "/editor/layout",
    vi: "/trinh-chinh-sua/giao-dien",
  },
};

export { pathnames, publicRoutes, authRoutes };
