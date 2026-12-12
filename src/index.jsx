import React from "react";
import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";
import store from "./redux/store";
import CentralContainer from "./components/centralContainer";
import SettingsMenu from "./components/settings/settingsMenu";

import GetImage from "./image/getImage";

import styles from "./index.module.css";
import "./style/global.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <GetImage type="background" />
      <div className={styles.page}>
        <SettingsMenu />
        <CentralContainer />
      </div>
    </Provider>
  </React.StrictMode>
);
