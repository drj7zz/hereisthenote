import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="foot-brand">Here Is The Note</p>
        <nav className="foot-links" aria-label="Footer">
          <Link href="/materials">Materials</Link>
          <Link href="/assignments">Assignments</Link>
          <Link href="/team">Team</Link>
          <Link href="/about">About</Link>
          <Link href="/policy">Policy</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <p className="foot-legal">
          © {new Date().getFullYear()} Here Is The Note · Made for students.
        </p>
      </div>
    </footer>
  );
}
