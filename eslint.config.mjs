import { createNodeResolver, importX } from "eslint-plugin-import-x";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const FEATURES = ["appearance", "background", "bookmarks", "clock"];

// Who may import whom (specs/002-typescript-solid-clean-code/plan.md).
const layers = [
  { target: "./src/shared", from: "./src", except: ["./shared"] },
  { target: "./src/settings", from: "./src", except: ["./settings", "./shared"] },
  { target: "./src/storage", from: "./src", except: ["./storage", "./settings", "./testing"] },
  ...FEATURES.map((feature) => ({
    target: `./src/features/${feature}`,
    from: "./src",
    except: [`./features/${feature}`, "./settings", "./shared"],
  })),
  { target: "./src/app", from: "./src/storage" },
];

export default tseslint.config(
  { ignores: ["build", "coverage"] },
  {
    files: ["**/*.{ts,tsx,mts}"],
    extends: [tseslint.configs.recommended, reactHooks.configs.flat.recommended],
    plugins: { "import-x": importX },
    settings: {
      "import-x/resolver-next": [
        createNodeResolver({ extensions: [".ts", ".tsx", ".js"] }),
      ],
      "import-x/parsers": { "@typescript-eslint/parser": [".ts", ".tsx"] },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { ignoreRestSiblings: true },
      ],
      "import-x/no-cycle": "warn",
      "import-x/no-restricted-paths": ["warn", { zones: layers }],
      "max-lines": ["warn", 200],
      complexity: ["warn", 10],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/storage/**", "src/testing/**", "src/setupTests.ts"],
    rules: {
      "no-restricted-imports": [
        "warn",
        { name: "dexie", message: "Only src/storage talks to IndexedDB." },
      ],
      "no-restricted-globals": ["warn", "localStorage", "indexedDB"],
      "no-restricted-properties": [
        "warn",
        { object: "window", property: "localStorage" },
        { object: "window", property: "indexedDB" },
      ],
    },
  },
  {
    // Plain lists of data.
    files: ["src/features/clock/timezones.ts"],
    rules: { "max-lines": "off" },
  }
);
