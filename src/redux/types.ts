// The value of a range input: a number in the defaults, and text after the user
// moves it. Do not convert it: "0" is truthy and 0 is not, and the styles
// depend on that.
export type RangeValue = number | string;

export interface CustomIcon {
  // The full URL of the bookmark, despite the name, which is a key in IndexedDB.
  domain: string;
  // A data URL, or "noIcon" when the icon must be deleted on save.
  icon: string;
}

export interface ImagesFromDB {
  image: string;
  cropImage: string;
  // Only present for an image that was not saved yet.
  blob?: { image: Blob; cropImage: Blob };
}

export interface SettingsState {
  bookmarkLinks: string[];
  AmPmTimerFormat: boolean;
  backgroundColor: string;
  textIconColor: string;
  backgroundColorOpacity: RangeValue;
  backdropFilterBlur: RangeValue;
  blurLevel: RangeValue;
  borderRadius: RangeValue;
  timezone: string;
  imagesFromDB: ImagesFromDB | null;
  // Missing or null until IndexedDB answers.
  customIcons?: CustomIcon[] | null;
  customImage?: boolean;
}

type SetStateItem = {
  [Item in keyof SettingsState]-?: {
    type: "SET_STATE_ITEM";
    item: Item;
    value: NonNullable<SettingsState[Item]>;
  };
}[keyof SettingsState];

export type SettingsAction =
  | SetStateItem
  | { type: "SAVE_SETTINGS" }
  | { type: "DISCARD_SETTINGS" };
