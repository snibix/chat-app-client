"use client";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import useAuthStore from "@/store/authStore";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
    if (isAuthenticated) {
      router.push("/chat/rooms");
    } else {
      router.push("/auth/login");
    }
  }, [isAuthenticated]);

  return (
    <div className="flex flex-col items-center gap-4">
      <Button disabled size="lg">
        <Spinner data-icon="inline-start" />
        Chargement ...
      </Button>
    </div>
  );
}
