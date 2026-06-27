import { PageHero } from "../../components/page-hero";
import { adminCollections } from "../../content/site";
import { contentChecklist } from "../../content/checklist";

export const metadata = {
  title: "Admin",
};

export default function AdminPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Local Admin Workflow"
        title="File-based content management for the MVP."
        description="This first version uses a local content workflow. Each department content collection already has a dedicated file path for updates."
        badge={{
          title: "MVP admin model",
          body: "Edit structured content files now, then upgrade to a richer admin layer later without changing the public design.",
        }}
      />

      <section className="section-shell">
        <div className="surface-panel">
          <div className="section-heading">
            <span className="eyebrow">Collections</span>
            <h2>Editable content collections</h2>
            <p>
              These file locations are the current source of truth for the MVP.
              Update the content files directly as new department information becomes available.
            </p>
          </div>

          <div className="admin-grid">
            {adminCollections.map((item) => (
              <article key={item.file} className="admin-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="path-tag">{item.file}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <div className="section-heading">
            <span className="eyebrow">Content Intake Order</span>
            <h2>Section-by-section replacement checklist</h2>
            <p>
              Use this list as the order for completing the remaining sections of
              the site.
            </p>
          </div>

          <div className="admin-grid">
            {contentChecklist.map((group) => (
              <article key={group.section} className="admin-card">
                <div className="card-meta">
                  <span className="status-pill">{group.priority} priority</span>
                </div>
                <h3>{group.section}</h3>
                <ul className="bullet-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
