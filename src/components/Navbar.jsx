import { LogOut, Moon, Sun, WalletCards } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
export default function Navbar() {
  const { user, logout } = useAuth(),
    { theme, toggleTheme } = useTheme();
  return (
    <header className="border-b bg-white dark:border-white/10 dark:bg-night-card">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-base font-extrabold">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
            <WalletCards size={19} />
          </span>
          <span>
            Credi<span className="text-primary">Khaata</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <span className="hidden max-w-48 truncate text-xs font-medium text-muted sm:block">
            {user?.email}
          </span>
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="grid size-9 place-items-center rounded-lg border bg-white text-muted transition hover:text-primary dark:border-white/10 dark:bg-night-input dark:text-gray-300"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={logout}
            className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-bold text-primary transition hover:bg-primary/10"
          >
            <LogOut size={15} />
            <span className="hidden xs:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
