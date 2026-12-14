import React from "react";
import ReactDOM from "react-dom/client";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ConfirmProvider } from "./context/ConfirmContext";
import App from "./App";
import "./index.css";
import { Analytics } from "@vercel/analytics/react";

function RootWithTheme() {
  const { dir, emotionCache } = useLanguage();

  const dynamicTheme = React.useMemo(
    () =>
      createTheme({
        direction: dir,
        palette: {
          mode: "light",
          primary: { main: "#0284C7", light: "#38BDF8", dark: "#0369A1" },
          secondary: { main: "#0D9488" },
          background: { default: "#F8FAFC", paper: "#FFFFFF" },
          text: { primary: "#0F172A", secondary: "#64748B" },
        },
        typography: {
          fontFamily: "'Cairo', 'Inter', 'Segoe UI', 'Roboto', sans-serif",
          button: { textTransform: "none", fontWeight: 600 },
        },
        shape: { borderRadius: 12 },
      }),
    [dir],
  );

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={dynamicTheme}>
        <CssBaseline />
        <ConfirmProvider>
          <App />
          <Analytics />
        </ConfirmProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <AuthProvider>
        <DataProvider>
          <RootWithTheme />
        </DataProvider>
      </AuthProvider>
    </LanguageProvider>
  </React.StrictMode>,
);
