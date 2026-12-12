// The value of a range input: a number in the defaults, and text after the user
// moves it. Do not convert it: "0" is truthy and 0 is not, and the styles
// depend on that.
export type RangeValue = number | string;

// The names are part of the data already saved by users.
export interface Preferences {
  bookmarkLinks: string[];
  AmPmTimerFormat: boolean;
  backgroundColor: string;
  textIconColor: string;
  backgroundColorOpacity: RangeValue;
  backdropFilterBlur: RangeValue;
  blurLevel: RangeValue;
  borderRadius: RangeValue;
  // Empty means the timezone of the browser.
  timezone: string;
}

export interface CustomIcon {
  // The full URL of the bookmark, despite the name, which is a key in IndexedDB.
  domain: string;
  // A data URL, or REMOVED_ICON.
  icon: string;
}

// Marks an icon to be deleted from the storage on save.
export const REMOVED_ICON = "noIcon";

export interface BackgroundUrls {
  imageUrl: string;
  cropUrl: string;
}

export interface BackgroundFiles {
  image: Blob;
  crop: Blob;
}

export interface Media {
  background: BackgroundUrls | null;
  // null until the storage answers.
  customIcons: CustomIcon[] | null;
}
