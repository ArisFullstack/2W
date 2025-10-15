import API from "@/common/configs/api";
import env from "../configs/env";
import { FetchDataOptions, TableDataResponse } from "@/components/custom/table/TableUi";

const pathName = "/pages";

// =======================Pages========================
const listPageApi = async (
  options: FetchDataOptions,
  domain: string
): Promise<TableDataResponse<any>> => {
  return API.get(
    `/pages/list?domain=${domain}&pageIndex=${options.pageIndex}&pageSize=${
      options.pageSize
    }&search=${encodeURIComponent(options.search)}`
  );
};

const addPageApi = async (data: any) => await API.post(pathName, data);

const delPageApi = async (id: string) => await API.delete(`${pathName}?id=${id}`);

const putPageApi = async ({ data, path, type }: { data: any; path: string; type: string }) =>
  await API.put(`${pathName}?path=${path}&type=${type}`, data);

const getPageApi = async (pathName: string, domain: string) => {
  const res = await fetch(`${env.HOST}/api/pages/content?domain=${domain}&path=${pathName}`);
  return res.json();
};

const listPageGroupApi = async (group: string, domain: string, page: number, limit: number) => {
  const res = await fetch(
    `${env.HOST}/api/pages/g?group=${group}&domain=${domain}&pageIndex=${page}&pageSize=${limit}`
  );
  return res.json();
};

const getSeoApi = async (pathName: string, domain: string) => {
  const res = await fetch(`${env.HOST}/api/pages/seo?domain=${domain}&path=${pathName}`);
  return res.json();
};

// =======================Groups========================
const listGroupApi = async (options: FetchDataOptions): Promise<TableDataResponse<any>> => {
  return await API.get(
    `/pages/group/list?pageIndex=${options.pageIndex}&pageSize=${
      options.pageSize
    }&search=${encodeURIComponent(options.search)}`
  );
};

const addGroupApi = async (data: any) => await API.post("/pages/group", data);
const delGroupApi = async (id: string) => await API.delete(`/pages/group?id=${id}`);

// =======================Layout========================
const getLayoutApi = async (domain: string, cookie: any) => {
  return await API.get(`/layout?domain=${domain}`, {
    headers: { Cookie: cookie },
  });
};

export {
  putPageApi,
  addPageApi,
  getPageApi,
  getSeoApi,
  listPageApi,
  delPageApi,
  addGroupApi,
  delGroupApi,
  listGroupApi,
  listPageGroupApi,
  getLayoutApi,
};
