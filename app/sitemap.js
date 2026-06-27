export const dynamic = "force-static";

const routes = [
  "",
  "/about",
  "/courses",
  "/courses/100-level",
  "/courses/200-level",
  "/courses/300-level",
  "/courses/400-level",
  "/staff",
  "/student-executives",
  "/gallery",
  "/contact",
  "/search",
  "/admin",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `https://cresa.netlify.app${route}`,
    lastModified: new Date("2026-06-27"),
  }));
}
