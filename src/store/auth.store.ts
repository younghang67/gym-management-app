import { create } from "zustand";
import { User } from "@/types/auth";

type AuthState = {
  user: User | null;
  setAuth: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setAuth: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
