import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import WorkSpaces from "./WorkSpace";
import MenuAdmin from "./menu/MenuAdmin";
import { FooterSidebarAdmin } from "./FooterSidebar";

type Workspace = {
  name: string;
  domain: string;
};

interface SidebarAdminProps extends React.ComponentProps<typeof Sidebar> {
  workspace: Workspace[];
}

export default function SidebarAdmin({ workspace, ...props }: SidebarAdminProps) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <WorkSpaces teams={workspace} />
      </SidebarHeader>
      <SidebarContent>
        <MenuAdmin />
      </SidebarContent>

      <SidebarFooter>
        <FooterSidebarAdmin data={1} files={2} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
