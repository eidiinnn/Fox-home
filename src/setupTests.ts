import "@testing-library/jest-dom/vitest";
import "fake-indexeddb/auto";

// structuredClone cannot copy the Blobs of jsdom. They are immutable, so sharing
// them is safe.
function cloneForIndexedDb<T>(value: T): T;
function cloneForIndexedDb(value: unknown): unknown {
  if (value instanceof Blob || value === null || typeof value !== "object")
    return value;
  if (Array.isArray(value)) return value.map(cloneForIndexedDb);
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, cloneForIndexedDb(item)])
  );
}
globalThis.structuredClone = cloneForIndexedDb;

// The app updates itself outside of events (clock, IndexedDB), and React 17
// warns about each update in tests. Every other error is still shown.
const showError = console.error;
console.error = (message: unknown, ...details: unknown[]) => {
  if (!String(message).includes("not wrapped in act(")) {
    showError(message, ...details);
  }
};
