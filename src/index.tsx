import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { App } from "./app/App";
import { createSettingsService } from "./settings/settingsService";
import { createSettingsStore } from "./settings/store";
import "./shared/global.css";
import { browserStorage } from "./storage/browserStorage";

const store = createSettingsStore(browserStorage.loadPreferences());
const service = createSettingsService(store, browserStorage);
service.loadMedia().catch(console.error);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App service={service} />
    </Provider>
  </StrictMode>
);
