import { createStore } from "redux";
import initialState, { readSavedSettings } from "./initialState";
import {
  saveOnDatabase,
  getDataFromDatabase,
} from "../indexDB/indexDbFunctions";
import type { SettingsAction, SettingsState } from "./types";

const settingReducer = (
  state: SettingsState = initialState(),
  action: SettingsAction
): SettingsState => {
  switch (action.type) {
    case "SET_STATE_ITEM": {
      return { ...state, [action.item]: action.value };
    }

    case "SAVE_SETTINGS": {
      const stateToLocalStorage = {
        ...state,
        imagesFromDB: null,
        customIcons: null,
      };
      localStorage.setItem("settings", JSON.stringify(stateToLocalStorage));

      let ImageDocument = null;
      if (state.imagesFromDB?.blob) {
        ImageDocument = {
          full: state.imagesFromDB.blob.image,
          crop: state.imagesFromDB.blob.cropImage,
        };
      }
      saveOnDatabase(ImageDocument, state.customIcons);

      return state;
    }

    case "DISCARD_SETTINGS": {
      const newState = readSavedSettings() ?? state;
      getDataFromDatabase();
      return newState;
    }

    default:
      return state;
  }
};

const store = createStore(settingReducer);

export default store;
