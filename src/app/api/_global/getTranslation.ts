import { getLocale, getTranslations } from "next-intl/server";

export async function getTranslationApi() {
  const locale = await getLocale();
  const trForm = await getTranslations({ locale, namespace: "FORM" });
  const trApi = await getTranslations({ locale, namespace: "API.ERROR" });
  return { trForm, trApi, locale, getTranslations };
}
