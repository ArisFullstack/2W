import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { Languages } from "lucide-react";
import LocaleSelect from "./LocaleSelect";

import {
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

export default function LocaleSwitcher() {
  const l = useTranslations("LOCALES");
  const locale = useLocale();

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger aria-label={l("LANGUAGE")}>
        <Languages size={16} strokeWidth={2} className='opacity-60' aria-hidden='true' />
        <span>{l("LANGUAGE")}</span>
      </DropdownMenuSubTrigger>

      <LocaleSelect defaultValue={locale}>
        {routing.locales.map((locale) => (
          <DropdownMenuRadioItem key={locale} value={locale}>
            {l(locale)}
          </DropdownMenuRadioItem>
        ))}
      </LocaleSelect>
    </DropdownMenuSub>
  );
}
