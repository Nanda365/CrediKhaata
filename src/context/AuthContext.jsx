import { createContext, useContext, useMemo, useState } from "react";
const AuthContext = createContext(null);
const USERS = "credikhaata-users",
  SESSION = "credikhaata-session";
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION));
    } catch {
      return null;
    }
  });
  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem(USERS) || "[]");
    if (users.some((u) => u.email === email))
      throw new Error("An account with this email already exists.");
    localStorage.setItem(
      USERS,
      JSON.stringify([...users, { email, password }]),
    );
    const session = { email };
    localStorage.setItem(SESSION, JSON.stringify(session));
    setUser(session);
  };
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem(USERS) || "[]");
    const demo = email === "demo@credikhaata.com" && password === "demo123";
    if (
      !demo &&
      !users.some((u) => u.email === email && u.password === password)
    )
      throw new Error("Invalid email or password.");
    const session = { email };
    localStorage.setItem(SESSION, JSON.stringify(session));
    setUser(session);
  };
  const logout = () => {
    localStorage.removeItem(SESSION);
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={useMemo(() => ({ user, login, signup, logout }), [user])}
    >
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
