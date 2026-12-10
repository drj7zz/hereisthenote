import { SettingsManager } from "./SettingsManager";

export const metadata = { title: "Site settings", robots: { index: false } };

export default function SettingsPage() {
  return <SettingsManager />;
}
