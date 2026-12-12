import "@testing-library/jest-dom";
import "fake-indexeddb/auto";

// jsdom has no structuredClone. Blobs are immutable, so sharing them is safe.
function cloneForIndexedDb(value) {
  if (value instanceof Blob || value === null || typeof value !== "object")
    return value;
  if (Array.isArray(value)) return value.map(cloneForIndexedDb);
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, cloneForIndexedDb(item)])
  );
}
global.structuredClone = cloneForIndexedDb;

// The app updates itself outside of events (clock, IndexedDB), and React 17
// warns about each update in tests. Every other error is still shown.
const showError = console.error;
console.error = (message, ...details) => {
  if (!String(message).includes("not wrapped in act(")) {
    showError(message, ...details);
  }
};
