import type { Dispatch } from "redux";
import { useDispatch, useSelector } from "react-redux";
import type { SettingsAction, SettingsState } from "./types";

export const useSettingsDispatch =
  useDispatch.withTypes<Dispatch<SettingsAction>>();
export const useSettings = useSelector.withTypes<SettingsState>();
