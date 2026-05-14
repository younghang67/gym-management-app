import api from "@/lib/axios";
import { AllMemberships } from "@/types/membership";

export const publicService = {
  getAllMemberships: async (): Promise<AllMemberships[]> => {
    const response = await api.get("/public/memberships");
    return response.data;
  },
};
