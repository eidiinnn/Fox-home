import Dexie, { type Table } from "dexie";
import type { CustomIcon } from "../settings/types";

interface StoredBackground {
  primaryKey: string;
  image: Blob;
  cropImage: Blob;
}

// Names, versions and tables are those of the data already saved by users.
export const iconDatabase = new Dexie("fox-home") as Dexie & {
  icons: Table<CustomIcon, string>;
};
iconDatabase.version(2).stores({
  // Not used, but removing it would change the database of existing users.
  image: "primaryKey, image, cropImage",
  icons: "domain, icon",
});

export const imageDatabase = new Dexie("imageDB") as Dexie & {
  itens: Table<StoredBackground, string>;
};
imageDatabase.version(2).stores({
  itens: "primaryKey, image, cropImage",
});
