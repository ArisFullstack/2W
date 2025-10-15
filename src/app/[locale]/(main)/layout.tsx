import { auth } from "@/auth";
import API from "@/common/configs/api";
import MainLayout from "@/components/layout/main";
import { headers } from "next/headers";

type Layout = {
  content: {
    css: string;
    header: string;
    footer: string;
  };
  seo: {
    customCodeHead: string;
    customCodeBody: string;
  };
};

const LayoutGlobal = async ({ children }: Readonly<{ children: React.ReactNode }>) => {
  const headersList = await headers();
  const host = headersList.get("host");
  const session = await auth();
  const data: Layout = await API.get(`/layout/public?domain=${host}`);
  const { content, seo } = data;

  const extractFooterHeight = (css: string | undefined): number => {
    if (!css) return 0;
    const match = css.match(/#Footer\s*{[^}]*height:\s*(\d+)px/);
    return match ? parseInt(match[1], 10) : 0;
  };
  const footerHeight = extractFooterHeight(content?.css);
  return (
    <MainLayout session={session} height={footerHeight} data={content} seo={seo}>
      {children}
    </MainLayout>
  );
};

export default LayoutGlobal;
