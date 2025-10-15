"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { getPathname } from "@/i18n/routing";
import { RiScanLine } from "@remixicon/react";
import { Bell, IdCardIcon, LayoutPanelTop, ShoppingBagIcon, UserIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const MenuAdmin: React.FC = () => {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const t = useTranslations("COMPONENTS.SIDE_BAR");
  const domain = searchParams.get("domain");

  const menu = [
    {
      title: t("WORKSPACE"),
      url: "#",
      items: [
        {
          title: t("MENU.DASHBOARD"),
          url: getPathname({ href: "/dashboard", locale }),
          icon: RiScanLine,
        },
        {
          title: t("MENU.USER"),
          url: getPathname({ href: "/dashboard/users", locale }),
          icon: UserIcon,
        },
        {
          title: t("MENU.NOTIFY"),
          url: getPathname({ href: "/dashboard/notifications", locale }),
          icon: Bell,
        },
        {
          title: t("MENU.CONTACT"),
          url: getPathname({ href: "/dashboard/contacts", locale }),
          icon: IdCardIcon,
        },
      ],
    },
    {
      title: t("WEBSITE"),
      url: "#",
      items: [
        {
          title: t("MENU.PAGE"),
          url: getPathname({ href: "/website/pages", locale }),
          icon: RiScanLine,
        },
        {
          title: t("MENU.LAYOUT"),
          url: `${getPathname({ href: "/editor/layout", locale })}?domain=${domain}`,
          icon: LayoutPanelTop,
        },
        {
          title: t("MENU.PRODUCT"),
          url: `${getPathname({ href: "/dashboard/products", locale })}?domain=${domain}`,
          icon: ShoppingBagIcon,
        },
      ],
    },
  ];

  return (
    <>
      {menu.map((item) => (
        <SidebarGroup key={item.title}>
          <SidebarGroupLabel className='uppercase text-muted-foreground/60'>
            {item.title}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {item.items.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className='group/menu-button font-medium gap-2 h-9 rounded-md bg-gradient-to-r hover:bg-transparent hover:from-sidebar-accent hover:to-sidebar-accent/40 data-[active=true]:from-primary/20 data-[active=true]:to-primary/5 [&>svg]:size-auto'
                      isActive={isActive}
                    >
                      <Link href={item.url}>
                        {item.icon && (
                          <item.icon
                            className='text-muted-foreground/60 group-data-[active=true]/menu-button:text-primary'
                            size={20}
                            aria-hidden='true'
                          />
                        )}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
};

export default MenuAdmin;
