import Link from "next/link";
import { PageHero } from "../../components/page-hero";
import { SectionHeading } from "../../components/section-heading";
import { courseLevels } from "../../lib/data";

export const metadata = {
  title: "Courses",
};

export default function CoursesPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Courses"
        title="Course pages organised by level."
        description="Browse courses by level and semester in a clear academic structure."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Levels"
            title="Choose a level page."
            description="Each level page groups courses by semester for easier reference."
          />

          <div className="course-level-grid">
            {courseLevels.map((level) => {
              const totalCourses = level.semesters.reduce(
                (sum, semester) => sum + semester.courses.length,
                0
              );

              return (
                <article key={level.slug} className="info-card">
                  <span className="status-pill">{level.title}</span>
                  <h3>{level.title}</h3>
                  <p>{level.overview}</p>
                  <div className="card-meta">
                    <span className="type-badge">{level.semesters.length} semesters</span>
                    <span className="type-badge">
                      {totalCourses ? `${totalCourses} listed courses` : "Course list in preparation"}
                    </span>
                  </div>
                  <Link href={`/courses/${level.slug}`}>Open {level.title}</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
