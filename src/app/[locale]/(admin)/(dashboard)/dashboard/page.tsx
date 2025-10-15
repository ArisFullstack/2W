import AreaChartUi from "@/components/custom/chart/AreaChart";
import AreaChartInteractive from "@/components/custom/chart/AreaChartInteractive";
import BarChartUi from "@/components/custom/chart/BarChart";
import { StatsGrid } from "@/components/pages/dashboard/stats-grid";
import { ChartColumnDecreasing, ChartPie, Eye, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PAGES.ADMIN.DASHBOARD" });

  const dataRevenueDaily = [
    { name: t("DAY_OF_WEEK.MONDAY"), data: 1200000 },
    { name: t("DAY_OF_WEEK.TUESDAY"), data: 1001000 },
    { name: t("DAY_OF_WEEK.WEDNESDAY"), data: 3212120 },
    { name: t("DAY_OF_WEEK.THURSDAY"), data: 600000 },
    { name: t("DAY_OF_WEEK.FRIDAY"), data: 900000 },
    { name: t("DAY_OF_WEEK.SATURDAY"), data: 32220 },
    { name: t("DAY_OF_WEEK.SUNDAY"), data: 3000000 },
  ];

  const dataUserDaily = [
    { name: t("DAY_OF_WEEK.MONDAY"), data: 1200000 },
    { name: t("DAY_OF_WEEK.TUESDAY"), data: 1001000 },
    { name: t("DAY_OF_WEEK.WEDNESDAY"), data: 3212120 },
    { name: t("DAY_OF_WEEK.THURSDAY"), data: 600000 },
    { name: t("DAY_OF_WEEK.FRIDAY"), data: 900000 },
    { name: t("DAY_OF_WEEK.SATURDAY"), data: 32220 },
    { name: t("DAY_OF_WEEK.SUNDAY"), data: 3000000 },
  ];

  const dataWebTraffic = [
    { date: "2024-06-26", desktop: 434, mobile: 380 },
    { date: "2024-06-27", desktop: 448, mobile: 490 },
    { date: "2024-06-28", desktop: 149, mobile: 200 },
    { date: "2024-06-29", desktop: 103, mobile: 160 },
    { date: "2024-06-30", desktop: 446, mobile: 400 },
  ];

  return (
    <>
      <StatsGrid
        stats={[
          {
            title: t("REVENUE.TOTAL"),
            value: "0",
            change: {
              value: "+0%",
              trend: "up",
            },
            icon: <ChartColumnDecreasing />,
          },
          {
            title: t("ORDERS.TOTAL"),
            value: "0",
            change: {
              value: "+0%",
              trend: "up",
            },
            icon: <ChartPie />,
          },
          {
            title: t("USERS.TOTAL"),
            value: "2",
            change: {
              value: "+0%",
              trend: "up",
            },
            icon: <UserRound />,
          },
          {
            title: t("WEBSITE_TRAFFIC.TOTAL"),
            value: "20",
            change: {
              value: "+0%",
              trend: "up",
            },
            icon: <Eye />,
          },
        ]}
      />

      <div className='grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6'>
        <BarChartUi title={t("REVENUE.WEEKLY")} day={"Hôm nay"} data={dataRevenueDaily} />
        <AreaChartUi title={t("USERS.WEEKLY")} day={"Hôm nay"} data={dataUserDaily} />
      </div>

      <AreaChartInteractive
        title={t("WEBSITE_TRAFFIC.WEEKLY")}
        description={t("WEBSITE_TRAFFIC.DESCRIPTION")}
        data={dataWebTraffic}
      />
    </>
  );
}
