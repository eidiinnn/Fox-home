import { BackgroundImage } from "../features/background/BackgroundImage";
import type { SettingsService } from "../settings/settingsService";
import styles from "./App.module.css";
import { HomePanel } from "./HomePanel";
import { SettingsMenu } from "./SettingsMenu";

interface AppProps {
  service: SettingsService;
}

export function App({ service }: AppProps) {
  return (
    <>
      <BackgroundImage />
      <div className={styles.page}>
        <SettingsMenu
          onSelectBackground={service.selectBackground}
          onSave={() => service.save().catch(console.error)}
          onDiscard={() => service.discard().catch(console.error)}
        />
        <HomePanel />
      </div>
    </>
  );
}
