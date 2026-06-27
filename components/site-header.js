import Link from "next/link";
import { navigation, siteMeta } from "../content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand-link">
          <img src={siteMeta.logo} alt={`${siteMeta.shortName} logo`} className="brand-logo" />
          <div className="brand-copy">
            <span className="brand-name">{siteMeta.shortName}</span>
            <span className="brand-meta">{siteMeta.university}</span>
          </div>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
