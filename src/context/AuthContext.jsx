import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "tapmatch_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [isBootstrapped, setIsBootstrapped] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setUser(parsed);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    } finally {
      setIsBootstrapped(true);
    }
  }, []);

  const login = (userData) => {
    if (!userData || !userData.username) {
      throw new Error("login(userData) requires { username }");
    }
    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateUser = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;

      const next = { ...prev, ...patch };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const value = useMemo(
    () => ({
      user,
      isAuthed: Boolean(user),
      isBootstrapped,
      login,
      logout,
      updateUser,
    }),
    [user, isBootstrapped]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
