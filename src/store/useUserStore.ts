import { create } from "zustand";

import { IUser } from "@/types/models";

interface UserStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
  clearUser: () => void;
}

const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user: IUser) => set({ user }),
  clearUser: () => set({ user: null }),
}));

export default useUserStore;
