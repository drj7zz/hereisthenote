import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page wrap" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem" }}>404</h1>
      <p className="lede" style={{ margin: "12px auto 24px" }}>
        That page does not exist. It may have moved or not been published yet.
      </p>
      <Link className="btn btn-primary" href="/">
        Back to home
      </Link>
    </div>
  );
}
