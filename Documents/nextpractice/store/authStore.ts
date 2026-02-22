import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
    user: any;
    token: string | null;

    logout: () => void;
    restore: () => void;
};

const useAuthStore = create<AuthState>()(
    (set) => ({
        user: null,
        token: null,


        logout: () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            set({ user: null, token: null });
        },

        restore: () => {
            if (typeof window === "undefined") return; // 🔥 Fix SSR

            console.log("Working restore")
            const authtoken = localStorage.getItem("token");
            const userData = localStorage.getItem("user");

            if (authtoken && userData) {
                console.log("token set")
                set({
                    token: authtoken,
                    user: JSON.parse(userData),
                });
            }
        },

    }),
);

export default useAuthStore;
