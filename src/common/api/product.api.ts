import API from "@/common/configs/api";
import { FetchDataOptions, TableDataResponse } from "@/components/custom/table/TableUi";

const pathName = "/products";
const listGroupProductApi = async () => await API.get(`${pathName}/group`);
const addGroupProductApi = async (data: any) => await API.post(`${pathName}/group`, data);
const delGroupProductApi = async (id: string) => await API.delete(`${pathName}/group?id=${id}`);

const getProductApi = async () => await API.get(`${pathName}`);
const addProductApi = async (data: any) => await API.post(`${pathName}`, data);
const putProductApi = async ({ data, id }: { data: any; id: string }) =>
  await API.put(`${pathName}?id=${id}`, data);
const listProductApi = async (
  options: FetchDataOptions,
  domain: string
): Promise<TableDataResponse<any>> => {
  return API.get(
    `${pathName}/list?domain=${domain}&pageIndex=${options.pageIndex}&pageSize=${
      options.pageSize
    }&search=${encodeURIComponent(options.search)}`
  );
};
const delProductApi = async (id: string) => await API.delete(`${pathName}?id=${id}`);

export {
  addGroupProductApi,
  delProductApi,
  getProductApi,
  listProductApi,
  putProductApi,
  listGroupProductApi,
  delGroupProductApi,
  addProductApi,
};
