import API from "@/common/configs/api";

const path = "/workspace";

// Get all workspaces
const listWorkSpace = async () => {
  return await API.get(path);
};

export { listWorkSpace };
