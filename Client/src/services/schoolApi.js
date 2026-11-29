import axios from "axios";

const localApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "") ||
  "http://localhost:5000/api";
const baseURL = import.meta.env.DEV ? localApiUrl : "/api";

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