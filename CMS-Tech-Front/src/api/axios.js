import axios from "axios";

// const URL = "http://127.0.0.1:8000/api/v1";

const apiAxios = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Accept": "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

export default apiAxios;
