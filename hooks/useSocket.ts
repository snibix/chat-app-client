import socket from "@/lib/socket";
import useAuthStore from "@/store/authStore";
import { useEffect } from "react";

export function useSocket() {
  const { token, isAuthenticated } = useAuthStore();

  useEffect(() => {
    // ici on gère la connexion
    if (!isAuthenticated) return;

    socket.auth = { token };
    socket.connect();

    return () => {
      // ici on nettoie quand le composant se démonte
      socket.disconnect();
    };
  }, [isAuthenticated]);
}
