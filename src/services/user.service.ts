import api from "@/lib/axios";
import { User, UpdateUserPayload, UserInfo } from "@/types/user";

export const userService = {
  getAllUsers: async (): Promise<UserInfo[]> => {
    const response = await api.get("/admin/users");
    return response.data;
  },

  getUserById: async (id: string | number): Promise<User> => {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  updateUser: async (id: string | number, data: UpdateUserPayload): Promise<User> => {
    const response = await api.put(`/admin/users/${id}`, data);
    return response.data;
  },
};
