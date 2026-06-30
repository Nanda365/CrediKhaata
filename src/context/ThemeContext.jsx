import { createContext, useContext, useEffect, useMemo, useState } from "react";
const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("credikhaata-theme") || "light",
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("credikhaata-theme", theme);
  }, [theme]);
  return (
    <ThemeContext.Provider
      value={useMemo(
        () => ({
          theme,
          toggleTheme: () => setTheme((v) => (v === "dark" ? "light" : "dark")),
        }),
        [theme],
      )}
    >
      {children}
    </ThemeContext.Provider>
  );
}
export const useTheme = () => useContext(ThemeContext);
