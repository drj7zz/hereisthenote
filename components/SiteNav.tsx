"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/materials", label: "Materials" },
  { href: "/assignments", label: "Assignments" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/policy", label: "Policy" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link className="brand" href="/" aria-label="Here Is The Note, home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-text">
            <strong>Here Is The Note</strong>
            <small>Southcity College · Birgunj</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href || pathname.startsWith(l.href + "/") ? "active" : ""}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link className="nav-cta" href="/materials">
          <span className="dot" aria-hidden="true" /> 1st Sem live
        </Link>
      </div>
    </header>
  );
}
