import API from "../configs/api";

const pathName = "/orders";

export const orderApi = async (checkout: any) => {
  const data = await API.post(pathName, checkout);
  return data;
};
