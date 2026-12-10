import { SiteNav } from "@/components/SiteNav";
import { SiteFooter, SiteFab } from "@/components/SiteFooter";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFab />
      <SiteFooter />
    </>
  );
}
