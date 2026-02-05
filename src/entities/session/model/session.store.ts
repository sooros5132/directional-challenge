import { User } from "@/src/shared/api/DirectionalClient";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface SessionState {
  accessToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export interface SessionStore extends SessionState {
  setSession: (session: {
    user: NonNullable<SessionState["user"]>;
    accessToken: NonNullable<SessionState["accessToken"]>;
    isAuthenticated: SessionState["isAuthenticated"];
  }) => void;
  logout: () => void;
}

export const useSessionStore = create(
  persist<SessionStore>(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      setSession(session) {
        set({
          user: session.user,
          accessToken: session.accessToken,
          isAuthenticated: session.isAuthenticated,
        });
      },
      logout() {
        set({user:null, accessToken: null, isAuthenticated: false });
      },
    }),
    {
      name: "session",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) =>
        Object.fromEntries(
          Object.entries(state).filter(([key]) => [
            "user",
            "accessToken",
            "isAuthenticated",
          ].includes(key))
        ) as SessionStore,
      version: 0.1,
    }
  )
);
