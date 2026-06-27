import { PageHero } from "../../components/page-hero";
import { SearchClient } from "../../components/search-client";
import { buildSearchIndex } from "../../lib/data";

export const metadata = {
  title: "Search",
};

export default function SearchPage() {
  const index = buildSearchIndex();

  return (
    <div className="page-main">
      <PageHero
        eyebrow="Search"
        title="Search across the department site."
        description="Search courses, resources, staff, student executives, announcements, and gallery content from one place."
        badge={{
          title: "Search scope",
          body: "All indexed content comes from local content files so it remains easy to maintain.",
        }}
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SearchClient index={index} />
        </div>
      </section>
    </div>
  );
}
