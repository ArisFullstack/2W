import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { signOut } from "@/auth";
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

import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/layout/language/locale-option";
import { getPathname } from "@/i18n/routing";
import { defaultAuthRoute } from "@/common/configs/routes";
import { useLocale } from "next-intl";
import ModeToggle from "@/components/layout/theme/ModeToggle";
import { getFirstLetter } from "@/lib/format";

export default function AvatarAdmin({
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
            <AvatarFallback>{getFirstLetter(name)}</AvatarFallback>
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
          {/* Theme */}
          <ModeToggle />

          {/* Language */}
          <LocaleSwitcher />
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <form
          action={async () => {
            "use server";
            await signOut({
              redirectTo: getPathname({ locale, href: defaultAuthRoute }),
            });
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
