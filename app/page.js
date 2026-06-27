import Link from "next/link";
import {
  announcements,
  courseLevels,
  quickLinks,
  resourceGroups,
  siteMeta,
  staffDirectory,
  studentExecutives,
} from "../lib/data";
import { PersonCard } from "../components/person-card";
import { SectionHeading } from "../components/section-heading";

export default function HomePage() {
  const homeExecutives = studentExecutives.slice(0, 2);
  const homeResources = resourceGroups.slice(0, 2);

  return (
    <div className="page-main">
      <section className="hero-section">
        <div className="hero-copy-block">
          <span className="eyebrow">Official Department Website</span>
          <h1>{siteMeta.department}</h1>
          <p>
            {siteMeta.faculty}, {siteMeta.university}. {siteMeta.welcomeMessage}
          </p>
          <div className="hero-actions">
            <Link href="/courses" className="button">
              Courses
            </Link>
            <Link href="/#resources" className="button-secondary">
              Resources
            </Link>
            <Link href="/#announcements" className="button-secondary">
              Announcements
            </Link>
            <Link href="/contact" className="button-secondary">
              Contact
            </Link>
          </div>
        </div>

        <div className="hero-media">
          <video
            className="hero-video"
            src="/media/background.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="hero-stat-panel">
            <h3>Department Overview</h3>
            <div className="hero-stat-grid">
              <div className="hero-stat-item">
                <span>Course Levels</span>
                <strong>100L - 400L</strong>
              </div>
              <div className="hero-stat-item">
                <span>Primary Users</span>
                <strong>Students and Staff</strong>
              </div>
              <div className="hero-stat-item">
                <span>Academic Focus</span>
                <strong>Computing and Robotics</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Department Summary"
            title="A serious academic website built around real department needs."
            description={siteMeta.summary}
          />

          <div className="quick-links-grid">
            {quickLinks.map((item) => (
              <article key={item.href} className="quick-link-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href={item.href}>Open section</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="announcements" className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Latest Notices"
            title="Recent department updates."
            description="Important information for students and visitors is kept visible on the homepage for quick access."
          />

          <div className="notice-grid">
            {announcements.map((item) => (
              <article key={item.id} className="notice-card">
                <div className="notice-meta">
                  <span className="status-pill">{item.category}</span>
                  <span className="type-badge">{item.target}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="card-meta">
                  <span className="type-badge">{item.date}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="notice-link"
                    >
                      {item.cta || "Open notice"}
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Resources"
            title="Student resources and department documents."
            description="Timetables, course materials, guides, and official documents are organised here for easy access."
          />

          <div className="resource-group-grid">
            {homeResources.map((group) => (
              <article key={group.title} className="resource-group-card">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="resource-list">
                  {group.items.map((item) => (
                    <div key={item.title} className="resource-item">
                      <strong>{item.title}</strong>
                      <span className="download-state">{item.type}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Courses"
            title="Course structure by level and semester."
            description="Courses are arranged by level and semester to make navigation simpler for students and staff."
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
                    <span className="type-badge">{totalCourses || "Pending"} course entries</span>
                  </div>
                  <Link href={`/courses/${level.slug}`}>View level page</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="People"
            title="Department leadership and student representation."
            description="Meet the head of department and the student executives currently featured on the site."
          />

          <div className="people-home-grid">
            <div className="people-home-lead">
              <PersonCard person={staffDirectory.hod} />
              <Link href="/staff" className="people-home-link">
                Open full staff page
              </Link>
            </div>

            <div className="person-grid">
              {homeExecutives.map((person) => (
                <PersonCard key={person.role} person={person} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
