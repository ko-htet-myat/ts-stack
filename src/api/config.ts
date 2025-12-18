// src/api/axiosInstance.ts
import { queryClient } from "@/lib/query-client";
import { useAuthStore } from "@/store/use-auth-store";
import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // Required to send/receive httpOnly cookies
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 error and we haven't tried refreshing yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh the session
        await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        // Retry the original request that failed
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh token is also expired? Forced logout
        useAuthStore.getState().logout();
        queryClient.clear();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
