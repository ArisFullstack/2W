"use client";
import React, { ReactNode } from "react";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/routing";

import {
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

type Props = {
  children: ReactNode;
  defaultValue: string;
};

const LocaleSelect = ({ defaultValue, children }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  function onSelectChange(value: string) {
    router.replace(
      // @ts-expect-error -- TypeScript will validate that only known `params`
      // are used in combination with a given `pathname`. Since the two will
      // always match for the current route, we can skip runtime checks.
      { pathname, params },
      { locale: value }
    );
  }

  return (
    <DropdownMenuPortal>
      <DropdownMenuSubContent>
        <DropdownMenuRadioGroup value={defaultValue} onValueChange={onSelectChange}>
          {children}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuPortal>
  );
};

export default LocaleSelect;
