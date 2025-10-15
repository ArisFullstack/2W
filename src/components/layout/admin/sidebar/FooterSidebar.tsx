"use client";

import { ChevronsUpDown, CircleFadingArrowUp, CreditCard, Sparkles } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function FooterSidebarAdmin({ data, files }: { data: number; files: number }) {
  const t = useTranslations("COMPONENTS.SIDE_BAR");

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
            >
              <Badge className='size-8 rounded-lg'>Pro</Badge>

              <div className='grid flex-1 text-left text-sm leading-tight'>
                <div className='flex items-center gap-2'>
                  <p>{t("MENU.FOOTER.DATA")}</p>
                  <Progress value={data} />
                </div>
                <div className='flex items-center gap-2'>
                  <p>{t("MENU.FOOTER.FILES")}</p>
                  <Progress value={files} />
                </div>
              </div>
              <ChevronsUpDown className='ml-auto size-4' />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-md'
            align='start'
            side='bottom'
            sideOffset={4}
          >
            <DropdownMenuLabel className='p-0 font-normal'>
              <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                <div className='grid flex-1 text-left text-sm leading-tight'>
                  <div className='flex items-center gap-2'>
                    <p>{t("MENU.FOOTER.DATA")}</p>
                    <Progress value={data} />
                    <span className='w-20'>{data} GB</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <p>{t("MENU.FOOTER.FILES")}</p>
                    <Progress value={files} />
                    <span className='w-20'>{files} GB</span>
                  </div>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem disabled>
                <Sparkles />
                {t("MENU.FOOTER.UPGRADE_TO_PRO")}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem disabled>
                <CircleFadingArrowUp />
                {t("MENU.FOOTER.PLANS")}
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <CreditCard />
                {t("MENU.FOOTER.BILLING")}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
