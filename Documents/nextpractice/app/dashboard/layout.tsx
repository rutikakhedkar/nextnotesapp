"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import useAuthStore from "@/store/authStore";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = useAuthStore();
  const router = useRouter();

  console.log("token from local",token)

  useEffect(() => {
    if (!token) {
      router.push("/");
    }
  }, [token]);

  return <>{children}</>;
}
