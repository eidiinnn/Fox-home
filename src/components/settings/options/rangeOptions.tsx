import { usePreference, useSettingsDispatch } from "../../../settings/hooks";
import { preferencesChanged } from "../../../settings/preferencesSlice";
import type { RangeValue } from "../../../settings/types";
import controls from "./controls.module.css";

interface RangeOption {
  title: string;
  step: string;
  min: string;
  max: string;
  state: RangeValue;
  setState: RangeSetting;
}

type RangeSetting =
  | "borderRadius"
  | "blurLevel"
  | "backgroundColorOpacity"
  | "backdropFilterBlur";

export default function BorderRadius() {
  const dispatch = useSettingsDispatch();

  function setBorderRadius(value: string, stateName: RangeSetting) {
    dispatch(preferencesChanged({ [stateName]: value }));
  }

  const options: RangeOption[] = [
    {
      title: "Container Corners",
      step: "0.2",
      min: "0",
      max: "50",
      state: usePreference("borderRadius"),
      setState: "borderRadius",
    },
    {
      title: "Background Blur",
      step: "0.1",
      min: "0",
      max: "10",
      state: usePreference("blurLevel"),
      setState: "blurLevel",
    },
    {
      title: "Container Opacity",
      step: "0.05",
      min: "0",
      max: "1",
      state: usePreference("backgroundColorOpacity"),
      setState: "backgroundColorOpacity",
    },
    {
      title: "Container Blur",
      step: "0.05",
      min: "0",
      max: "25",
      state: usePreference("backdropFilterBlur"),
      setState: "backdropFilterBlur",
    },
  ];

  return (
    <>
      {options.map((option) => {
        return (
          <div className={`${controls.item} ${controls.row} ${controls.noMargin}`} key={option.title}>
            <h1 className={`${controls.title} ${controls.smallTitle}`}>{option.title}</h1>
            <input className={controls.range}
              type="range"
              step={option.step}
              min={option.min}
              max={option.max}
              value={option.state}
              onChange={(e) => setBorderRadius(e.target.value, option.setState)}
            />
          </div>
        );
      })}
    </>
  );
}
