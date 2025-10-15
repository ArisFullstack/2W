import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import SidebarAdmin from "@/components/layout/admin/sidebar/Sidebar";
import { RiScanLine } from "@remixicon/react";
import AvatarAdmin from "@/components/layout/admin/header/Avarar";
import { ReactNode } from "react";
import SearchDialog from "@/components/layout/admin/header/SearchDialog";
import { auth } from "@/auth";
import { listWorkSpace } from "@/common/api/workspace.api";

const Layout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  const session = await auth();
  if (!session) {
    return null;
  }
  const workspace: any = await listWorkSpace();

  const { email, name, image } = session.user;
  return (
    <SidebarProvider>
      <SidebarAdmin workspace={workspace} />
      <SidebarInset className='overflow-hidden px-4 lg:px-6'>
        <header className='flex h-16 shrink-0 items-center gap-2 border-b'>
          <div className='flex flex-1 items-center gap-2 px-3'>
            <SidebarTrigger className='-ms-4' />
            <Separator orientation='vertical' className='mr-2 data-[orientation=vertical]:h-4' />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className='hidden md:block'>
                  <BreadcrumbLink href='#'>
                    <RiScanLine size={22} aria-hidden='true' />
                    <span className='sr-only'>Dashboard</span>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className='hidden md:block' />
                <BreadcrumbItem>
                  <BreadcrumbPage>Contacts</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className='flex gap-3 ml-auto'>
            <SearchDialog />
            <AvatarAdmin avatar={image} email={email} name={name} />
          </div>
        </header>
        <div className='flex flex-1 flex-col gap-4 lg:gap-6 py-4 lg:py-6'>{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
