import { useState, type ChangeEvent, type MouseEvent } from "react";
import { useSettings, useSettingsDispatch } from "../../../redux/hooks";
import { isBookmarkUrl } from "./bookmarkUrl";
import { readAsDataUrl } from "./readAsDataUrl";
import Popover from '@mui/material/Popover';
import Button from '@mui/material/Button';

import { IoIosCloseCircle } from "react-icons/io";
import controls from "./controls.module.css";
import styles from "./bookmark.module.css";

export default function Bookmark() {
  const dispatch = useSettingsDispatch();
  const bookmark = useSettings((state) => state.bookmarkLinks);
  const customIcons = useSettings((state) => state.customIcons);

  async function correctUrlIndicator(target: HTMLInputElement) {
    const url = target.value;
    const isValid = await isBookmarkUrl(url);
    if (target.value !== url) return;
    target.style.outline = `2px solid ${isValid ? "#1FE0A2" : "#e01f5d"}`;
  }

  function inputOnChange(
    event: ChangeEvent<HTMLInputElement>,
    index: number
  ) {
    const change = [...bookmark];
    change[index] = event.target.value;
    dispatch({ type: "SET_STATE_ITEM", item: "bookmarkLinks", value: change });
    correctUrlIndicator(event.target);
  }

  function inputRemove(index: number) {
    const bookmarkToDispatch = [...bookmark];

    const customIconChange = [...(customIcons ?? [])];
    const domainIndex = customIconChange
      .map((v) => v.domain)
      .indexOf(bookmarkToDispatch[index]);

    if (domainIndex >= 0) {
      customIconChange[domainIndex].icon = "noIcon";
      dispatch({
        type: "SET_STATE_ITEM",
        item: "customIcons",
        value: customIconChange,
      });
    }

    bookmarkToDispatch.splice(index, 1);
    dispatch({
      type: "SET_STATE_ITEM",
      item: "bookmarkLinks",
      value: bookmarkToDispatch,
    });
  }

  function addNewInput() {
    if (bookmark.length >= 6) return null;
    return <button className={controls.button} onClick={addNewInputOnClick}>Add</button>;
  }

  function addNewInputOnClick() {
    const change = [...bookmark, ""];
    dispatch({ type: "SET_STATE_ITEM", item: "bookmarkLinks", value: change });
  }

  async function addCustomIconToAUrl(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !urlToCustom) return;
    if (file.type !== 'image/png' && file.type !== 'image/jpeg' && file.type !== 'image/svg+xml') {
      return alert('You can use only png and jpg image formats.');
    }

    const icon = await readAsDataUrl(file);
    const customIconsToDispatch = [...(customIcons ?? [])];

    const domainIndex = customIconsToDispatch.map((v) => v.domain).indexOf(urlToCustom);
    if (domainIndex >= 0) customIconsToDispatch[domainIndex].icon = icon;
    else customIconsToDispatch.push({ domain: urlToCustom, icon });

    dispatch({
      type: "SET_STATE_ITEM",
      item: "customIcons",
      value: customIconsToDispatch,
    });
    handleClose();
  }

  function iconRemove() {
    if (!customIcons || !urlToCustom) return null;

    const customIconsToDispatch = [...customIcons];
    const domainIndex = customIconsToDispatch.map((v) => v.domain).indexOf(urlToCustom);

    if (domainIndex < 0) return null;

    customIconsToDispatch[domainIndex].icon = "noIcon";
    dispatch({
      type: "SET_STATE_ITEM",
      item: "customIcons",
      value: customIconsToDispatch,
    });
    handleClose();
  }


  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [urlToCustom, seturlToCustom] = useState<string | null>(null);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    seturlToCustom((event.currentTarget.dataset.url || null))
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    seturlToCustom(null);
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <div className={controls.item}>
      <h1 className={controls.title}>Bookmark</h1>
      {bookmark.map((url, index) => {
        return (
          <div className={styles.row} key={index}>
            <input className={styles.url}
              type='url'
              value={url}
              onChange={(event) => inputOnChange(event, index)}
            />
            <Button
              aria-describedby='propoover'
              data-url={url}
              variant='contained'
              onClick={handleClick}
              style={{
                width: '160px',
                height: '22px',
                borderRadius: '2px',
                backgroundColor: '#464649',
                fontFamily: 'roboto',
                fontSize: '13.3px',
                fontWeight: '400',
                padding: '0 10px',
                margin: '0 3px',
                textTransform: 'none',
              }}
            >
              Custom Icon
            </Button>
            <div className={styles.remove} onClick={() => inputRemove(index)}>
              <IoIosCloseCircle />
            </div>
          </div>
        );
      })}
      {addNewInput()}

      <Popover
        id='propoover'
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'center',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <div className={styles.popover}>
          <h1 className={styles.popoverTitle}>Custom icon</h1>
          <div className={`${styles.row} ${styles.popoverRow}`}>
            <input
              className={controls.fileInput}
              type='file'
              onChange={addCustomIconToAUrl}
            />
            <div className={styles.remove} onClick={iconRemove}>
              Remove the custom icon
              <IoIosCloseCircle />
            </div>
          </div>
        </div>
      </Popover>
    </div>
  );
}
