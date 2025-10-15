import API from "@/common/configs/api";

const pathName = "/auth";

type loginType = {
  email: string;
  password: string;
};

type registerType = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

// Get all workspaces
const registerMutationFn = async (data: registerType) => await API.post(`${pathName}/register`, data);
const loginMutationFn = async (data: loginType) => await API.post(`${pathName}/login`, data);

export { registerMutationFn, loginMutationFn };
