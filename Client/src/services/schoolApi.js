import axios from "axios";

const schoolApi = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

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