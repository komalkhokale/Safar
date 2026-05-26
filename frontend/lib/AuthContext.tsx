"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface AuthUser {
  id: string;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phone?: string | null;
  dob?: string | null;
  address?: string | null;
  role?: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  updateUser: (user: AuthUser | null) => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
  isLoggedIn: false,
});

function normalizeUser(user: AuthUser | null): AuthUser | null {
  if (!user) {
    return null;
  }

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();

  return {
    ...user,
    name: fullName || user.name?.trim() || user.email || user.phone || "User",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedToken = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      setToken(savedToken);

      if (!savedToken) {
        localStorage.removeItem("user");
        localStorage.removeItem("navbar_user");
        setUser(null);
        return;
      }

      if (!savedUser) {
        setUser(null);
        return;
      }

      try {
        setUser(normalizeUser(JSON.parse(savedUser) as AuthUser));
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("navbar_user");
        setUser(null);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const login = useCallback((newToken: string, newUser: AuthUser) => {
    const normalizedUser = normalizeUser(newUser);

    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    localStorage.setItem("navbar_user", JSON.stringify(normalizedUser));
    setToken(newToken);
    setUser(normalizedUser);
    window.dispatchEvent(new Event("storage"));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("navbar_user");
    setToken(null);
    setUser(null);
    window.dispatchEvent(new Event("storage"));
  }, []);

  const updateUser = useCallback((nextUser: AuthUser | null) => {
    const normalizedUser = normalizeUser(nextUser);

    if (!normalizedUser) {
      localStorage.removeItem("user");
      localStorage.removeItem("navbar_user");
      setUser(null);
      window.dispatchEvent(new Event("storage"));
      return;
    }

    localStorage.setItem("user", JSON.stringify(normalizedUser));
    localStorage.setItem("navbar_user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    window.dispatchEvent(new Event("storage"));
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      updateUser,
      isLoggedIn: !!token,
    }),
    [login, logout, token, updateUser, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
