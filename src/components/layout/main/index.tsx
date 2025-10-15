"use client";

import React, { ReactNode } from "react";
import parse, { domToReact } from "html-react-parser";
import type { Element } from "domhandler";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import AvararUser from "../user/AvararUser";
import DrawerUi from "@/components/custom/dialog/DrawerUi";
import MenuMobile from "../mobile/MenuMobile";
import MobileMenu from "../mobile/MenuMobile";

type Layout = {
  css: string;
  header: string;
  footer: string;
};

const MainLayout = ({
  data,
  height,
  session,
  children,
  seo,
}: {
  data: Layout;
  session: any;
  height: number;
  children: ReactNode;
  seo: any;
}) => {
  const htmlToReact = (htmlString: string | undefined) =>
    htmlString
      ? parse(htmlString, {
          replace: (node) => {
            if (node.type === "tag") {
              const element = node as Element;

              // if (element.attribs?.href === "/cart") {
              //   const originalContent = domToReact(element.children as any);
              //   return (
              //     <Link href={"/cart"}>
              //       <span className='relative inline-block'>
              //         {originalContent}
              //         <Badge className='left-[90%]' variant={"notify"}>
              //           {items.length}
              //         </Badge>
              //       </span>
              //     </Link>
              //   );
              // }

              if (element.attribs?.id === "i3zvrr-2") {
                const originalContent = domToReact(element.children as any);
                return (
                  <>
                    <span className='relative'>
                      {originalContent}
                      <Badge className='left-[80%]' variant={"notify"}>
                        {items.length}
                      </Badge>
                    </span>
                  </>
                );
              }

              if (element.attribs?.href === "/login") {
                const originalContent = domToReact(element.children as any);
                return session?.user ? (
                  <AvararUser
                    email={session?.user?.email || ""}
                    name={session?.user?.name || ""}
                    avatar={session?.user?.image || ""}
                  />
                ) : (
                  <Link href={"/login"}>{originalContent}</Link>
                );
              }

              if (element.attribs?.id === "icon-menu-mobile") {
                const Tag = element.name as keyof JSX.IntrinsicElements; // Giữ nguyên thẻ gốc, ví dụ 'i', 'div', etc.
                return (
                  <Tag
                    {...element.attribs}
                    onClick={() => setOpen(true)}
                    style={{
                      cursor: "pointer",
                      ...(element.attribs.style ? { ...element.attribs.style } : {}),
                    }}
                  >
                    {domToReact(element.children as any)}
                  </Tag>
                );
              }

              if (element.attribs?.class) {
                // Chuyển đổi class thành className
                element.attribs.className = element.attribs.class;
                delete element.attribs.class;
              }

              // Kiểm tra nếu là thẻ <a> thì chuyển thành Link của Next.js
              if (node.name === "a") {
                const href = element.attribs.href;
                return (
                  <Link href={href} legacyBehavior>
                    <a {...element.attribs}>{domToReact(element.children as any)}</a>
                  </Link>
                );
              }
            }
          },
        })
      : null;

  const [open, setOpen] = React.useState(false);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: data.css }} />
      <div dangerouslySetInnerHTML={{ __html: seo?.customCodeBody }} />
      <div className='fixed top-0 z-50 w-full'>{htmlToReact(data?.header)}</div>
      <div className='flex flex-col mx-auto' style={{ minHeight: `calc(100dvh - ${height}px)` }}>
        {children}
      </div>
      {htmlToReact(data?.footer)}

      <MobileMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default MainLayout;
