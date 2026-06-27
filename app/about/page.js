import { PageHero } from "../../components/page-hero";
import { SectionHeading } from "../../components/section-heading";
import { aboutContent } from "../../lib/data";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="About"
        title="Department background, direction, and purpose."
        description="Learn about the department's history, mission, vision, academic direction, and the student community that supports its growth."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Overview"
            title="The department at a glance."
            description={aboutContent.intro}
          />

          <div className="split-grid">
            <article className="info-card">
              <h3>{aboutContent.history.title}</h3>
              <p>{aboutContent.history.body}</p>
            </article>

            <article className="info-card">
              <h3>{aboutContent.mission.title}</h3>
              <p>{aboutContent.mission.body}</p>
            </article>
          </div>

          <div className="split-grid" style={{ marginTop: "18px" }}>
            <article className="info-card">
              <h3>{aboutContent.vision.title}</h3>
              <p>{aboutContent.vision.body}</p>
            </article>

            <article className="info-card">
              <h3>Objectives</h3>
              <ul className="bullet-list">
                {aboutContent.objectives.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Outcomes"
            title="What the department trains students to become."
            description="The programme develops graduates who can teach, build, and apply technology in practical academic and professional settings."
          />

          <div className="split-grid">
            <article className="info-card">
              <h3>Graduate Profile</h3>
              <ul className="bullet-list">
                {aboutContent.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="info-card">
              <h3>Career Opportunities</h3>
              <ul className="bullet-list">
                {aboutContent.careers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Student Community"
            title="The role of CRESA within the department."
            description="The student association remains part of the department identity and growth story."
          />

          <div className="split-grid">
            <article className="info-card">
              <h3>{aboutContent.association.title}</h3>
              <p>{aboutContent.association.body}</p>
            </article>

            <article className="info-card">
              <span className="type-badge">Department Motto</span>
              <h3>ICT Skills-for development.</h3>
              <p>
                This motto reflects the department's practical orientation toward
                technology, learning, and impact.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
