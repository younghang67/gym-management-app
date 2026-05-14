import api from "@/lib/axios";
import { TrainerProfile } from "@/types/trainerProfile";

export const trainerService = {
  createTrainerProfile: async (data: TrainerProfile) => {
    const response = await api.post("/v1/trainer-profiles", data);
    return response.data;
  },

  updateUser: async (userId: string | number, data: TrainerProfile): Promise<TrainerProfile> => {
    const response = await api.put(`/v1/trainer-profiles/${userId}`, data);
    return response.data;
  },

  getSingleTrainerProfile: async (userId: string | number): Promise<TrainerProfile> => {
    const response = await api.get(`/v1/trainer-profiles/${userId}`);
    return response.data;
  },
};
