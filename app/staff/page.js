import { PageHero } from "../../components/page-hero";
import { PersonCard } from "../../components/person-card";
import { SectionHeading } from "../../components/section-heading";
import { staffDirectory } from "../../lib/data";

export const metadata = {
  title: "Staff",
};

export default function StaffPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Staff"
        title="Department staff structure."
        description="Meet the academic and administrative team within the Department of Computer and Robotics Education."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="HOD"
            title="Head of Department"
            description="Department leadership information."
          />

          <div className="person-grid" style={{ gridTemplateColumns: "minmax(0, 360px)" }}>
            <PersonCard person={staffDirectory.hod} />
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Lecturers"
            title="Lecturer directory"
            description="Academic staff profiles can be maintained here with names, specializations, and contact details."
          />
          <div className="person-grid">
            {staffDirectory.lecturers.map((person, index) => (
              <PersonCard key={`${person.role}-${index}`} person={person} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Support"
            title="Administrative support"
            description="Administrative contacts and support roles for the department."
          />
          <div className="person-grid" style={{ gridTemplateColumns: "minmax(0, 320px)" }}>
            {staffDirectory.support.map((person, index) => (
              <PersonCard key={`${person.role}-${index}`} person={person} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
