import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BackgroundUrls, CustomIcon, Media } from "./types";

const initialState: Media = { background: null, customIcons: null };

const mediaSlice = createSlice({
  name: "media",
  initialState,
  reducers: {
    backgroundChanged: (
      state,
      { payload }: PayloadAction<BackgroundUrls | null>
    ) => ({ ...state, background: payload }),
    customIconsChanged: (
      state,
      { payload }: PayloadAction<CustomIcon[] | null>
    ) => ({ ...state, customIcons: payload }),
  },
});

export const { backgroundChanged, customIconsChanged } = mediaSlice.actions;
export const mediaReducer = mediaSlice.reducer;
