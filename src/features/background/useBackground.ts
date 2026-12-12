import { useMedia } from "../../settings/hooks";
import type { BackgroundUrls } from "../../settings/types";
import defaultImage from "./defaultImage.jpg";

const DEFAULT_BACKGROUND: BackgroundUrls = {
  imageUrl: defaultImage,
  cropUrl: defaultImage,
};

export function useBackground(): BackgroundUrls {
  return useMedia("background") ?? DEFAULT_BACKGROUND;
}
