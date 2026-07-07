import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { authService } from "../services/api/authService";
import { setAccessToken } from "../services/api/axiosClient";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On first load, try to silently refresh using the httpOnly cookie so a
  // page reload doesn't log the user out.
  useEffect(() => {
    async function bootstrap() {
      try {
        const data = await authService.refresh();
        setAccessToken(data.access_token);
        setUser(data.user);
      } catch {
        setAccessToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    bootstrap();
  }, []);

  const register = useCallback(async (payload) => {
    return authService.register(payload);
  }, []);

  const login = useCallback(async (payload) => {
    const data = await authService.login(payload);
    setAccessToken(data.access_token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  const forgotPassword = useCallback((email) => authService.forgotPassword(email), []);

  const resetPassword = useCallback(
    (token, newPassword) => authService.resetPassword(token, newPassword),
    []
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      register,
      login,
      logout,
      forgotPassword,
      resetPassword,
    }),
    [user, isLoading, register, login, logout, forgotPassword, resetPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
