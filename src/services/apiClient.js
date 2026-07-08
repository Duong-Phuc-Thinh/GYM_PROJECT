import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("gym_auth_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const normalizedError = {
      success: false,
      message: error.response?.data?.message || error.message || "Có lỗi xảy ra khi gọi API.",
      errors: error.response?.data?.errors || [],
      status: error.response?.status,
    };

    return Promise.reject(normalizedError);
  },
);

export default apiClient;
