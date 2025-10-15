import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Bell, ChartPie, LogOut, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { getFirstLetter } from "@/lib/format";
import LocaleSwitcher from "../language/locale-option";
import { handleSignOut } from "@/common/action/Logout";
import ModeToggle from "../theme/ModeToggle";

export default function AvararUser({
  name,
  email,
  avatar,
}: {
  name: string;
  email: string;
  avatar: string;
}) {
  const t = useTranslations("COMPONENTS.SIDE_BAR");
  const locale = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className='hover:bg-transparent' variant='ghost' size={"icon"}>
          <Avatar className='size-9'>
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className='bg-white text-black'>{getFirstLetter(name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className='max-w-64' side='bottom' align='end'>
        {/* Email */}
        <DropdownMenuLabel className='flex min-w-0 flex-col'>
          <span className='truncate text-sm font-medium text-foreground'>{name}</span>
          <span className='truncate text-xs font-normal text-muted-foreground'>{email}</span>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <Link href={"/dashboard"}>
            <DropdownMenuItem>
              <ChartPie size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
              <span>{t("MENU.DASHBOARD")}</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/dashboard/users"}>
            <DropdownMenuItem>
              <User size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
              <span>{t("MENU.USER")}</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/dashboard/notifications"}>
            <DropdownMenuItem>
              <Bell size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
              <span>{t("MENU.NOTIFY")}</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          {/* Theme */}
          <ModeToggle />

          {/* Language */}
          <LocaleSwitcher />
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <form
          action={async () => {
            await handleSignOut(locale);
          }}
        >
          <button className='w-full' type='submit'>
            <DropdownMenuItem>
              <LogOut size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
              {t("MENU.LOGOUT")}
            </DropdownMenuItem>
          </button>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
