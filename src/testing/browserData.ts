// Reads and writes user data with browser APIs only, in the exact format of
// version 0.1.18. It must not import app code: it is what proves that the data
// of existing users still loads.
import { IDBFactory } from "fake-indexeddb";

// Dexie multiplies its versions by 10, so version(2) is 20 in the browser.
const DATABASE_VERSION = 20;

type Schema = Record<string, { keyPath: string; indexes: string[] }>;

const SCHEMAS = {
  imageDB: {
    itens: { keyPath: "primaryKey", indexes: ["image", "cropImage"] },
  },
  "fox-home": {
    image: { keyPath: "primaryKey", indexes: ["image", "cropImage"] },
    icons: { keyPath: "domain", indexes: ["icon"] },
  },
} satisfies Record<string, Schema>;

type DatabaseName = keyof typeof SCHEMAS;

export const DEFAULT_SETTINGS = {
  bookmarkLinks: [
    "https://discord.com/channels/@me",
    "https://github.com/",
    "https://www.reddit.com/",
    "https://www.linkedin.com/",
    "https://web.whatsapp.com/",
    "https://www.notion.so/",
  ],
  AmPmTimerFormat: false,
  backgroundColor: "#000F16",
  textIconColor: "#96b1b0",
  backgroundColorOpacity: 0.1,
  backdropFilterBlur: 25,
  blurLevel: 2,
  borderRadius: 50,
  imagesFromDB: null,
  timezone: "",
};

// Dexie keeps the first `indexedDB` it sees, so the global object stays the same
// and only the data behind it is replaced.
let factory = new IDBFactory();
const currentFactory: IDBFactory = {
  open: (...args) => factory.open(...args),
  deleteDatabase: (...args) => factory.deleteDatabase(...args),
  databases: () => factory.databases(),
  cmp: (a, b) => factory.cmp(a, b),
};
globalThis.indexedDB = currentFactory;

export function resetBrowserData() {
  localStorage.clear();
  factory = new IDBFactory();
}

export function writeSettings(changes = {}) {
  localStorage.setItem(
    "settings",
    JSON.stringify({ ...DEFAULT_SETTINGS, customIcons: null, ...changes })
  );
}

export function readSettings() {
  return JSON.parse(localStorage.getItem("settings") ?? "null");
}

function asPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function openDatabase(name: DatabaseName) {
  const request = indexedDB.open(name, DATABASE_VERSION);
  request.onupgradeneeded = () => {
    Object.entries(SCHEMAS[name] as Schema).forEach(([table, { keyPath, indexes }]) => {
      const store = request.result.createObjectStore(table, { keyPath });
      indexes.forEach((index) => store.createIndex(index, index));
    });
  };
  return asPromise(request);
}

async function withTable<T>(
  name: DatabaseName,
  table: string,
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>
) {
  const database = await openDatabase(name);
  const result = await asPromise(
    action(database.transaction(table, mode).objectStore(table))
  );
  database.close();
  return result;
}

export function writeCustomIcon(url: string, icon: string) {
  return withTable("fox-home", "icons", "readwrite", (store) =>
    store.put({ domain: url, icon })
  );
}

export function readCustomIcons() {
  return withTable("fox-home", "icons", "readonly", (store) => store.getAll());
}

export function writeBackground(image: Blob, cropImage: Blob) {
  return withTable("imageDB", "itens", "readwrite", (store) =>
    store.put({ primaryKey: "using", image, cropImage })
  );
}

export function readBackground() {
  return withTable("imageDB", "itens", "readonly", (store) =>
    store.get("using")
  );
}
