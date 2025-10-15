"use client";

import React from "react";
import { Moon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

const ModeToggle = () => {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("THEME");

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger aria-label={t("_")}>
        <Moon size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
        <span>{t("_")}</span>
      </DropdownMenuSubTrigger>

      <DropdownMenuPortal>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
            <DropdownMenuRadioItem value='light'>{t("LIGHT")}</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='dark'>{t("DARK")}</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='system'>{t("DEVICE")}</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuPortal>
    </DropdownMenuSub>
  );
};

export default ModeToggle;
