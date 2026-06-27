import "./globals.css";
import { BackToTop } from "../components/back-to-top";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { siteMeta } from "../content/site";

export const metadata = {
  title: {
    default: `${siteMeta.shortName} | ${siteMeta.department}`,
    template: `%s | ${siteMeta.shortName}`,
  },
  description:
    "Official website for the Department of Computer and Robotics Education, University of Uyo.",
  metadataBase: new URL("https://cresa.netlify.app"),
  openGraph: {
    title: `${siteMeta.shortName} | ${siteMeta.department}`,
    description:
      "Department news, courses, staff, student executives, gallery, and contact information for CRESA.",
    url: "https://cresa.netlify.app",
    siteName: siteMeta.shortName,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="site-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
