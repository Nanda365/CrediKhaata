import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { CustomerProvider } from "./context/CustomerContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <CustomerProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                className:
                  "!rounded-xl !border !border-line !bg-white !px-4 !py-3 !text-sm !font-semibold !text-ink !shadow-soft dark:!border-white/10 dark:!bg-night-card dark:!text-white",
                success: {
                  iconTheme: { primary: "#0F9D94", secondary: "#fff" },
                },
                error: { iconTheme: { primary: "#991B1B", secondary: "#fff" } },
              }}
            />
          </CustomerProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
