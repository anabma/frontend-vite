import { create } from "zustand";
import { useQueryClient } from "@tanstack/react-query";

import apiClient from "@/services/api/client";
import { IUser } from "@/types/models";

interface ModalStore {
  coach: IUser | null;
  setCoach: (coach: IUser | null) => void;
  refreshCoach: () => void;
  isRefreshing: boolean;
}

const useModalStore = create<ModalStore>((set, get) => ({
  coach: null,
  isRefreshing: false,

  setCoach: (coach) => set({ coach }),

  refreshCoach: async () => {
    const { coach } = get();

    if (!coach) return;

    set({ isRefreshing: true });

    // Here we're assuming you have access to your API functions
    // You'll need to implement this part based on your API structure
    try {
      // This will be implemented in the hook below since we can't use
      // React Query directly in the store
      set({ isRefreshing: false });
    } catch (error) {
      console.error("Failed to refresh coach data:", error);
      set({ isRefreshing: false });
    }
  },
}));

export function useSelectedCoachRefresh() {
  const queryClient = useQueryClient();
  const coach = useModalStore((state) => state.coach);

  const refreshCoach = async () => {
    if (!coach) return;

    // Invalidate and refetch the coach data
    await queryClient.invalidateQueries({ queryKey: ["users", coach.id] });
    const freshData = await apiClient<{ data: IUser }>(`users/${coach.id}`);

    // Update the store with the fresh data
    if (freshData?.data) {
      useModalStore.getState().setCoach(freshData.data);
    }
  };

  return { refreshCoach };
}

export default useModalStore;
