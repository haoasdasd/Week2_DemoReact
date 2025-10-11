import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface UserState {
  name: string;
  email: string;
  setUser: (name: string, email: string) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        name: "Guest",
        email: "",
        setUser: (name, email) => set({ name, email }),
        clearUser: () => set({ name: "Guest", email: "" }),
      }),
      { name: "user-storage" } // key trong localStorage
    )
  )
);
