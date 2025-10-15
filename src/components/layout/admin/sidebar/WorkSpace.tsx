"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { RiExpandUpDownLine, RiAddLine } from "@remixicon/react";
import { GalleryVerticalEnd } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function WorkSpaces({
  teams,
}: {
  teams: {
    name: string;
    domain: string;
  }[];
}) {
  const route = useRouter();
  const searchParams = useSearchParams();
  const [activeTeam, setActiveTeam] = useState(() => {
    const domain = searchParams.get("domain");
    return teams.find((team) => team.domain === domain) ?? teams[0] ?? null;
  });

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground gap-3 [&>svg]:size-auto'
            >
              <div className='flex aspect-square size-8 items-center justify-center rounded-md overflow-hidden bg-sidebar-primary text-sidebar-primary-foreground'>
                <GalleryVerticalEnd className='!size-5' />
              </div>

              <div className='grid flex-1 text-left text-sm leading-tight'>
                <span className='truncate font-semibold'>{activeTeam.name}</span>
                <span className='truncate text-xs'>{activeTeam.domain}</span>
              </div>

              <RiExpandUpDownLine
                className='ms-auto text-muted-foreground/60'
                size={20}
                aria-hidden='true'
              />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-md'
            align='start'
            side='bottom'
            sideOffset={4}
          >
            <DropdownMenuLabel className='uppercase text-muted-foreground/60 text-xs'>
              Teams
            </DropdownMenuLabel>
            {teams.map((team) => (
              <DropdownMenuItem
                key={team.name}
                onClick={() => {
                  setActiveTeam(team);
                  route.push(`?domain=${team.domain}`);
                }}
                className='gap-2 p-2'
              >
                <div className='flex size-6 items-center justify-center rounded-md overflow-hidden'>
                  <GalleryVerticalEnd className='!size-5' />
                </div>

                <div className='grid flex-1 text-left text-sm leading-tight'>
                  <span className='truncate font-semibold'>{team.name}</span>
                  <span className='truncate text-xs'>{team.domain}</span>
                </div>
                {/* <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut> */}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled className='gap-2 p-2'>
              <RiAddLine className='opacity-60' size={16} aria-hidden='true' />
              <div className='font-medium'>Add team</div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
