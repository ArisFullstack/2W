import API from "@/common/configs/api";
import { FetchDataOptions, TableDataResponse } from "@/components/custom/table/TableUi";

const pathName = "/users";

const listUserApi = async (options: FetchDataOptions): Promise<TableDataResponse<any>> => {
  return API.get(
    `${pathName}/list?pageIndex=${options.pageIndex}&pageSize=${
      options.pageSize
    }&search=${encodeURIComponent(options.search)}`
  );
};

export { listUserApi };
