import { create } from "zustand";

import apiClient from "@/services/api/client";
import { IUser } from "@/types/models";

interface UserStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
  clearUser: () => void;
  refreshUser: () => Promise<void>;
  isRefreshing: boolean;
}

const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isRefreshing: false,
  setUser: (user: IUser) => set({ user }),
  clearUser: () => set({ user: null }),

  refreshUser: async () => {
    const { user } = get();

    if (!user) return;

    try {
      set({ isRefreshing: true });

      const response = await apiClient<{ data: IUser }>(`users/${user.id}`);

      if (response && response.data) {
        set({ user: response.data });
      }
    } catch (error) {
      console.log("Failed to refresh user data:", error);
    } finally {
      set({ isRefreshing: false });
    }
  }
}));

export default useUserStore;
