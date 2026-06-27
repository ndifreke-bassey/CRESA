import { PageHero } from "../../components/page-hero";
import { PersonCard } from "../../components/person-card";
import { SectionHeading } from "../../components/section-heading";
import { studentExecutives } from "../../lib/data";

export const metadata = {
  title: "Student Executives",
};

export default function StudentExecutivesPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Student Executives"
        title="Executive structure for the association."
        description="The executive council of CRESA represents students and supports departmental activities across levels."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Executive Council"
            title="Current executive roles"
            description="Profiles, levels, and portraits for the student executive council are listed here."
          />

          <div className="person-grid">
            {studentExecutives.map((person, index) => (
              <PersonCard key={`${person.role}-${index}`} person={person} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
