import api from "@/lib/axios";
import { AllMemberships, AssignMembership, Membership, UserLookup } from "@/types/membership";

export const membershipService = {
  createMembership: async (data: Membership) => {
    const response = await api.post("/admin/memberships", data);
    return response.data;
  },

  assignMembership: async (data: AssignMembership) => {
    const response = await api.post("/admin/memberships/assign", data);
    return response.data;
  },

  getSingleMembership: async (id: string | number): Promise<Membership> => {
    const response = await api.get(`/admin/memberships/${id}`);
    return response.data;
  },

  getAllMemberships: async (): Promise<AllMemberships[]> => {
    const response = await api.get("/admin/memberships");
    return response.data;
  },
  getUsersLookup: async (): Promise<UserLookup[]> => {
    const response = await api.get("/admin/memberships/lookup/users");
    return response.data;
  },
  deleteMembership: async (id: string | number) => {
    try {
      const response = await api.delete(`/admin/memberships/${id}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error("In use membership Cannot delete membership");
      }
      throw new Error(error.response?.data?.message || "An error occurred during deletion");
    }
  },
};
