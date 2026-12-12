type RangePreference =
  | "borderRadius"
  | "blurLevel"
  | "backgroundColorOpacity"
  | "backdropFilterBlur";

interface RangeControl {
  title: string;
  preference: RangePreference;
  min: number;
  max: number;
  step: number;
}

export const RANGE_CONTROLS: RangeControl[] = [
  {
    title: "Container Corners",
    preference: "borderRadius",
    min: 0,
    max: 50,
    step: 0.2,
  },
  {
    title: "Background Blur",
    preference: "blurLevel",
    min: 0,
    max: 10,
    step: 0.1,
  },
  {
    title: "Container Opacity",
    preference: "backgroundColorOpacity",
    min: 0,
    max: 1,
    step: 0.05,
  },
  {
    title: "Container Blur",
    preference: "backdropFilterBlur",
    min: 0,
    max: 25,
    step: 0.05,
  },
];
