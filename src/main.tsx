import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { SettingsProvider } from "./utils/SettingsContext.tsx";
import { SubscriptionProvider } from "./utils/SubscriptionContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SettingsProvider>
      <SubscriptionProvider>
        <App />
      </SubscriptionProvider>
    </SettingsProvider>
  </StrictMode>
);
