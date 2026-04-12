import { User } from "@/types";
import { create } from "zustand";

interface AuthStore {
  //état
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;

  //actions
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  logout: () => void;
}

const useAuthStore = create<AuthStore>((set) => ({
  //valeur initiales
  user: null,
  token: null,
  isAuthenticated: false,

  //fonctions
  setUser: (user: User) => {
    set({ user });
  },
  setToken: (token: string) => set({ token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));

export default useAuthStore;
