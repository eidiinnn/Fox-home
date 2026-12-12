import Resizer from "react-image-file-resizer";

const MAX_WIDTH = 1280;
const MAX_HEIGHT = 720;
const FORMAT = "PNG";
// The library asks for a quality, but PNG has no loss and ignores it.
const QUALITY = 50;
const ROTATION = 0;

export function resizeImage(file: Blob): Promise<Blob> {
  return new Promise((resolve, reject) => {
    Resizer.imageFileResizer(
      file,
      MAX_WIDTH,
      MAX_HEIGHT,
      FORMAT,
      QUALITY,
      ROTATION,
      (result) => {
        if (result instanceof Blob) resolve(result);
        else reject(new Error("The image could not be resized"));
      },
      "blob"
    );
  });
}
