import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_PREFERENCES } from "./defaultPreferences";
import type { Preferences } from "./types";

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: DEFAULT_PREFERENCES,
  reducers: {
    preferencesChanged: (
      state,
      { payload }: PayloadAction<Partial<Preferences>>
    ) => ({ ...state, ...payload }),
    preferencesReplaced: (_, { payload }: PayloadAction<Preferences>) =>
      payload,
  },
});

export const { preferencesChanged, preferencesReplaced } =
  preferencesSlice.actions;
export const preferencesReducer = preferencesSlice.reducer;
