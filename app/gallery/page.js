import { PageHero } from "../../components/page-hero";
import { SectionHeading } from "../../components/section-heading";
import { galleryEntries } from "../../lib/data";

export const metadata = {
  title: "Gallery",
};

export default function GalleryPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Gallery and Projects"
        title="Events, projects, and practical showcases."
        description="Showcase department events, robotics activities, seminars, and student work."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Showcase"
            title="Events, projects, and robotics activity."
            description="Each section can grow into a richer story, photo grid, or project feature."
          />

          <div className="gallery-grid">
            {galleryEntries.map((entry) => (
              <article key={entry.title} className="info-card">
                <span className="type-badge">{entry.category}</span>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
