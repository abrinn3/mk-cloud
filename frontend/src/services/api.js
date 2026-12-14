import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-5342eb5d.up.railway.app",
});

export default api;
