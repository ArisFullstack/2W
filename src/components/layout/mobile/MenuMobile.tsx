"use client";

import { useEffect, useState } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  ChevronDown,
  Home,
  ShoppingCart,
  Newspaper,
  Phone,
  Sparkles,
  User2,
  PhoneCall,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const menuTochucsukien = [
  {
    title: "Giới Thiệu",
    href: "/",
    icon: <Home className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Dịch Vụ",
    icon: <Sparkles className='h-4 w-4 mr-2 text-muted-foreground' />,
    children: [
      { title: "Thuê LED MATRIX", href: "/led-matrix" },
      { title: "Thuê Màn Hình LED", href: "/man-hinh-led" },
      { title: "Thuê Âm Thanh Ánh Sáng", href: "/am-thanh-anh-sang" },
      { title: "Thuê Đội Múa Lân Sư Rồng", href: "/doi-mua-lan-su-rong" },
      { title: "Thi Công Gian Hàng Triễn Lãm", href: "/gian-hang-trien-lam" },
    ],
  },
  {
    title: "Sản Phẩm",
    href: "/products",
    icon: <ShoppingCart className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Tin Tức",
    href: "/g/tin-tuc",
    icon: <Newspaper className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Liên Hệ",
    href: "/lien-he",
    icon: <Phone className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Đăng Nhập",
    href: "/login",
    icon: <User2 className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
];

const menuThietkesukien = [
  {
    title: "Giới Thiệu",
    href: "/",
    icon: <Home className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Dịch Vụ",
    icon: <Sparkles className='h-4 w-4 mr-2 text-muted-foreground' />,
    children: [
      { title: "Thuê LED MATRIX", href: "/led-matrix" },
      { title: "Thuê Màn Hình LED", href: "/man-hinh-led" },
      { title: "Thuê Âm Thanh Ánh Sáng", href: "/am-thanh-anh-sang" },
      { title: "Thuê Đội Múa Lân Sư Rồng", href: "/doi-mua-lan-su-rong" },
      { title: "Thi Công Gian Hàng Triễn Lãm", href: "/gian-hang-trien-lam" },
    ],
  },
  {
    title: "Thiết Bị Sự Kiện",
    href: "/thiet-bi-su-kien",
    icon: <ShoppingCart className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Tin Tức",
    href: "/g/tin-tuc",
    icon: <Newspaper className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
  {
    title: "Liên Hệ",
    href: "/lien-he",
    icon: <Phone className='h-4 w-4 mr-2 text-muted-foreground' />,
  },
];

export default function MobileMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const [menuItems, setMenuItems] = useState(menuTochucsukien); // Default

  // Detect domain
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      if (hostname.includes("thietkesukien")) {
        setMenuItems(menuThietkesukien);
      } else {
        setMenuItems(menuTochucsukien);
      }
    }
  }, []);

  const toggleItem = (index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side='left' className='w-64 p-2'>
        <div className='flex flex-col h-full justify-between'>
          <div>
            <div className='text-2xl font-bold text-primary px-3 mb-4'>BOSSVIET</div>
            <nav className='space-y-1'>
              {menuItems.map((item, index) =>
                item.children ? (
                  <Collapsible
                    key={index}
                    open={!!openItems[index]}
                    onOpenChange={() => toggleItem(index)}
                  >
                    <CollapsibleTrigger
                      className={cn(
                        "flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition"
                      )}
                    >
                      <div className='flex items-center'>
                        {item.icon}
                        <span>{item.title}</span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted-foreground transition-transform duration-200",
                          openItems[index] && "rotate-180"
                        )}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent className='pl-5 mt-1 space-y-1'>
                      {item.children.map((child, childIdx) => (
                        <Link
                          key={childIdx}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className='block px-2 py-1.5 text-sm text-muted-foreground rounded-md hover:bg-muted hover:text-foreground transition'
                        >
                          {child.title}
                        </Link>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className='flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition'
                  >
                    {item.icon}
                    {item.title}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div className='text-sm p-2 border-t space-y-2'>
            <div className='flex items-center gap-1'>
              <PhoneCall className='size-5' /> 0909825915 - 0985980795
            </div>
            <div className='flex items-center gap-1'>
              <Mail className='size-5' /> trangtrisukienpro@gmail.com
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
