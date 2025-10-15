import GlobalLayout from "@/components/layout/GlobalLayout";
import StatusPage from "@/components/pages/Status";
import { getLocale } from "next-intl/server";
import React from "react";

const NotFound = async () => {
  const locale = await getLocale();
  return (
    <GlobalLayout locale={locale}>
      <StatusPage title='404' description='404' />
    </GlobalLayout>
  );
};

export default NotFound;
