import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import CentralContainer from "./components/centralContainer";
import SettingsMenu from "./components/settings/settingsMenu";
import GetImage from "./image/getImage";
import { createSettingsService } from "./settings/settingsService";
import { createSettingsStore } from "./settings/store";
import { browserStorage } from "./storage/browserStorage";

import styles from "./index.module.css";
import "./shared/global.css";

const store = createSettingsStore(browserStorage.loadPreferences());
const service = createSettingsService(store, browserStorage);
service.loadMedia().catch(console.error);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <GetImage type="background" />
      <div className={styles.page}>
        <SettingsMenu service={service} />
        <CentralContainer />
      </div>
    </Provider>
  </StrictMode>
);
