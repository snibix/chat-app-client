import { login, register } from "@/lib/api";
import useAuthStore from "@/store/authStore";
import { useState } from "react";

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { setUser, setToken, logout } = useAuthStore();

  const handleLogin = async (username: string, password: string) => {
    setIsLoading(true);

    try {
      const data = await login(username, password);
      setUser(data.user);
      setToken(data.token);
    } catch (error) {
      setError("Identifiants incorrects");
    } finally {
      setIsLoading(false);
    }
  };

  // écris handleRegister toi même, même logique

  const handleRegister = async (
    username: string,
    password: string,
    email: string,
  ) => {
    setIsLoading(true);

    try {
      const data = await register(username, email, password);
      setUser(data.user);
      setToken(data.token);
    } catch (error) {
      setError("Erreur lors de l'inscription");
    } finally {
      setIsLoading(false);
    }
  };

  return { handleLogin, handleRegister, isLoading, error };
}
