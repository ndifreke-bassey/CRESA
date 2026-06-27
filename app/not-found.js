import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-main">
      <section className="section-shell">
        <div className="surface-panel">
          <div className="section-heading">
            <span className="eyebrow">Page Not Found</span>
            <h2>This page does not exist yet.</h2>
            <p>
              Return to the homepage or continue through the main department
              sections.
            </p>
          </div>
          <div className="hero-actions">
            <Link href="/" className="button">
              Go Home
            </Link>
            <Link href="/courses" className="button-secondary">
              Browse Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
