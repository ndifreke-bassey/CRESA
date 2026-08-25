import Link from "next/link";
import { navigation, siteMeta } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer-wrap">
      <div className="container site-footer-grid">
        <div className="footer-block">
          <h3>{siteMeta.shortName}</h3>
          <p>{siteMeta.department}</p>
          <p>{siteMeta.faculty}</p>
          <p>{siteMeta.university}</p>
        </div>

        <div className="footer-block">
          <h3>Quick Links</h3>
          <div className="footer-links">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-block">
          <h3>Contact</h3>
          <p>{siteMeta.officeAddress}</p>
          <p>{siteMeta.email}</p>
          <p>{siteMeta.phone}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          {siteMeta.department}, {siteMeta.university}. Powered by{" "}
          <a
            href="https://linktr.ee/eagletechhq"
            target="_blank"
            rel="noreferrer"
          >
            Eagletech HQ
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
