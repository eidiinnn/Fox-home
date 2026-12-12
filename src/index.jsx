import React from "react";
import ReactDOM from "react-dom";

import { Provider } from "react-redux";
import store from "./redux/store";
import CentralContainer from "./components/centralContainer";
import SettingsMenu from "./components/settings/settingsMenu";

import GetImage from "./image/getImage";

import styles from "./index.module.css";
import "./style/global.css";

ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <GetImage type="background" />
      <div className={styles.page}>
        <SettingsMenu />
        <CentralContainer />
      </div>
    </Provider>
  </React.StrictMode>,
  document.getElementById("root")
);
