"use client";

import { useEffect } from "react";
import useAuthStore from "@/store/authStore";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const restore = useAuthStore((state) => state.restore);
console.log("Auth working")
  useEffect(() => {
    console.log("calling restore")
    restore();   // 🔥 restore store on app load
  }, []);

  return <>{children}</>;
}
