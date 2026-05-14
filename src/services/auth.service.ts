import api from "@/lib/axios";
import { LoginPayload, LoginResponse, RegisterUser } from "@/types/auth";

export const authService = {
  login: async (data: LoginPayload): Promise<LoginResponse> => {
    const response = await api.post("/auth/login", data);
    return response.data;
  },

  register: async (data: RegisterUser) => {
    const response = await api.post("/admin/users", data);
    return response.data;
  },

  logout: async () => {
    const res = await api.post("/auth/logout");
    return res.data;
  },
};
