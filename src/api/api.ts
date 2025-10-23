import axios from "axios";

const baseURL = import.meta.env.VITE_PUBLIC_BASE_API || "/api";

const api = axios.create({
  baseURL,
});

// 請求攔截：自動帶上 JWT
api.interceptors.request.use(
  (config: any) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (err) => Promise.reject(err)
);

// 回應攔截：401 時可做登出或導到登入（這裡先簡單處理）
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // 你也可以在這裡清掉 token 並導頁
      // localStorage.removeItem('token')
      // window.location.href = '/login'
    }
    return Promise.reject(err);
  }
);

export default api;
