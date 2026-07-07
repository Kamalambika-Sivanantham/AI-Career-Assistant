import { axiosClient } from "./axiosClient";

export const authService = {
  register: (payload) => axiosClient.post("/api/v1/auth/register", payload).then((res) => res.data),

  login: (payload) => axiosClient.post("/api/v1/auth/login", payload).then((res) => res.data),

  refresh: () => axiosClient.post("/api/v1/auth/refresh").then((res) => res.data),

  logout: () => axiosClient.post("/api/v1/auth/logout").then((res) => res.data),

  getMe: () => axiosClient.get("/api/v1/auth/me").then((res) => res.data),

  forgotPassword: (email) =>
    axiosClient.post("/api/v1/auth/forgot-password", { email }).then((res) => res.data),

  resetPassword: (token, new_password) =>
    axiosClient.post("/api/v1/auth/reset-password", { token, new_password }).then((res) => res.data),
};
