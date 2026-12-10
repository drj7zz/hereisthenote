import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="foot-brand">
          Here Is The Note <span className="sep">·</span>{" "}
          <span className="muted">Southcity College of Science and Technology, Birgunj</span>
        </p>
        <nav className="foot-links" aria-label="Footer">
          <Link href="/materials">Materials</Link>
          <Link href="/team">Team</Link>
          <Link href="/policy">Policy</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <p className="foot-legal">
          © 2026 Here Is The Note. Student-run and unofficial. No ownership is claimed over third-party material.
        </p>
      </div>
    </footer>
  );
}

export function SiteFab() {
  return (
    <Link className="fab" href="/contact" aria-label="Contribute notes">
      <span className="fab-icon" aria-hidden="true">↑</span>
      <span className="fab-text">Contribute</span>
    </Link>
  );
}
