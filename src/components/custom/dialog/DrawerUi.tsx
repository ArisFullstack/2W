"use client";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ReactNode } from "react";

type DirectionType = "top" | "right" | "bottom" | "left";

export default function DrawerUi({
  children,
  trigger,
  open,
  setOpen,
  direction = "right",
  title,
  description,
}: {
  children: ReactNode;
  trigger?: ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  direction?: DirectionType;
  title?: string;
  description?: string;
}) {
  return (
    <Drawer open={open} onOpenChange={setOpen} direction={direction}>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <div className='px-4 overflow-auto'>{children}</div>
      </DrawerContent>
    </Drawer>
  );
}
