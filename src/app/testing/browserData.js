// Reads and writes user data with browser APIs only, in the exact format of
// version 0.1.18. It must not import app code: it is what proves that the data
// of existing users still loads.
import { IDBFactory } from "fake-indexeddb";

// Dexie multiplies its versions by 10, so version(2) is 20 in the browser.
const DATABASE_VERSION = 20;

const SCHEMAS = {
  imageDB: {
    itens: { keyPath: "primaryKey", indexes: ["image", "cropImage"] },
  },
  "fox-home": {
    image: { keyPath: "primaryKey", indexes: ["image", "cropImage"] },
    icons: { keyPath: "domain", indexes: ["icon"] },
  },
};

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
globalThis.indexedDB = {
  open: (...args) => factory.open(...args),
  deleteDatabase: (...args) => factory.deleteDatabase(...args),
  databases: () => factory.databases(),
  cmp: (a, b) => factory.cmp(a, b),
};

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
  return JSON.parse(localStorage.getItem("settings"));
}

function asPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function openDatabase(name) {
  const request = indexedDB.open(name, DATABASE_VERSION);
  request.onupgradeneeded = () => {
    Object.entries(SCHEMAS[name]).forEach(([table, { keyPath, indexes }]) => {
      const store = request.result.createObjectStore(table, { keyPath });
      indexes.forEach((index) => store.createIndex(index, index));
    });
  };
  return asPromise(request);
}

async function withTable(name, table, mode, action) {
  const database = await openDatabase(name);
  const result = await asPromise(
    action(database.transaction(table, mode).objectStore(table))
  );
  database.close();
  return result;
}

export function writeCustomIcon(url, icon) {
  return withTable("fox-home", "icons", "readwrite", (store) =>
    store.put({ domain: url, icon })
  );
}

export function readCustomIcons() {
  return withTable("fox-home", "icons", "readonly", (store) => store.getAll());
}

export function writeBackground(image, cropImage) {
  return withTable("imageDB", "itens", "readwrite", (store) =>
    store.put({ primaryKey: "using", image, cropImage })
  );
}
