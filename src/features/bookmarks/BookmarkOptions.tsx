import { useState } from "react";
import {
  useMedia,
  usePreference,
  useSettingsDispatch,
} from "../../settings/hooks";
import { customIconsChanged } from "../../settings/mediaSlice";
import { preferencesChanged } from "../../settings/preferencesSlice";
import { Button } from "../../shared/Button";
import { OptionItem } from "../../shared/OptionItem";
import { BookmarkRow } from "./BookmarkRow";
import { CustomIconPopover } from "./CustomIconPopover";
import { removeCustomIcon } from "./customIcons";

const MAX_BOOKMARKS = 6;

export function BookmarkOptions() {
  const dispatch = useSettingsDispatch();
  const links = usePreference("bookmarkLinks");
  const customIcons = useMedia("customIcons");
  const [iconTarget, setIconTarget] = useState<{
    url: string;
    button: HTMLElement;
  } | null>(null);

  const setLinks = (bookmarkLinks: string[]) =>
    dispatch(preferencesChanged({ bookmarkLinks }));

  function removeBookmark(index: number) {
    dispatch(customIconsChanged(removeCustomIcon(customIcons, links[index])));
    setLinks(links.filter((_, i) => i !== index));
  }

  return (
    <OptionItem title="Bookmark">
      {links.map((url, index) => (
        <BookmarkRow
          key={index}
          url={url}
          onChange={(newUrl) => setLinks(links.with(index, newUrl))}
          onCustomizeIcon={(button) => setIconTarget({ url, button })}
          onRemove={() => removeBookmark(index)}
        />
      ))}
      {links.length < MAX_BOOKMARKS && (
        <Button onClick={() => setLinks([...links, ""])}>Add</Button>
      )}
      <CustomIconPopover
        target={iconTarget}
        onClose={() => setIconTarget(null)}
      />
    </OptionItem>
  );
}
