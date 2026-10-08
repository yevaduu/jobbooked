import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App";
import "./styles/tokens.css";
import "./styles/tailwind.css";
import { configureAnalytics } from "./lib/analytics";
import { siteConfig } from "./config/active";

configureAnalytics(siteConfig.analytics.enabled, siteConfig.analytics.endpoint);

/**
 * Runtime theme application (Phase 5G/7): config colors become CSS tokens so a
 * client rebrand never requires editing components or rebuilding Tailwind.
 */
function applyTheme() {
  const root = document.documentElement;
  root.style.setProperty("--jb-color-blue", siteConfig.theme.accentPrimary);
  root.style.setProperty("--jb-color-cyan", siteConfig.theme.accentSecondary);
  root.style.setProperty("--jb-color-amber", siteConfig.theme.conversionAccent);
  if (siteConfig.theme.background) root.style.setProperty("--jb-bg", siteConfig.theme.background);
}
applyTheme();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
