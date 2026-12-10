import { TeamManager } from "./TeamManager";

export const metadata = { title: "Team", robots: { index: false } };

export default function TeamAdminPage() {
  return <TeamManager />;
}
