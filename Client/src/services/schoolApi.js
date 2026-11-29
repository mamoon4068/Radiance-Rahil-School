import axios from "axios";

const configuredUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
const baseURL = configuredUrl
  ? configuredUrl.endsWith("/api") ? configuredUrl : configuredUrl + "/api"
  : import.meta.env.DEV ? "http://localhost:5000/api" : "/api";

const schoolApi = axios.create({
  baseURL,

  timeout: 60000,
});

export const adminHeaders = () => ({
  headers: {
    Authorization: `Bearer ${sessionStorage.getItem(
      "adminToken"
    )}`,
  },
});

export default schoolApi;