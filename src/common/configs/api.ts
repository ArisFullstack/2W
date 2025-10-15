import axios from "axios";
import env from "./env";

const API = axios.create({
  baseURL: `${env.HOST}/api`,
  timeout: 60000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    return Promise.reject(error.response?.data || error);
  }
);

export default API;
