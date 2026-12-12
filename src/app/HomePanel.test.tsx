import { act, render } from "@testing-library/react";
import { Provider } from "react-redux";
import { chooseIcon } from "../features/bookmarks/bookmarkIcon";
import { formatTime } from "../features/clock/formatTime";
import { DEFAULT_PREFERENCES } from "../settings/defaultPreferences";
import { preferencesChanged } from "../settings/preferencesSlice";
import { createSettingsStore } from "../settings/store";
import { HomePanel } from "./HomePanel";

vi.mock("../features/bookmarks/bookmarkIcon", { spy: true });
vi.mock("../features/clock/formatTime", { spy: true });

test("moving a slider does not render the bookmarks and the clock again", () => {
  const store = createSettingsStore(DEFAULT_PREFERENCES);
  render(
    <Provider store={store}>
      <HomePanel />
    </Provider>
  );
  vi.mocked(chooseIcon).mockClear();
  vi.mocked(formatTime).mockClear();

  act(() => {
    store.dispatch(preferencesChanged({ blurLevel: "5" }));
  });
  act(() => {
    store.dispatch(preferencesChanged({ borderRadius: "5" }));
  });

  expect(chooseIcon).not.toHaveBeenCalled();
  expect(formatTime).not.toHaveBeenCalled();
});
