import { notFound } from "next/navigation";
import { CourseSemesterBlock } from "../../../components/course-semester-block";
import { PageHero } from "../../../components/page-hero";
import { SectionHeading } from "../../../components/section-heading";
import { courseLevels, getCourseLevel } from "../../../lib/data";

export function generateStaticParams() {
  return courseLevels.map((level) => ({ level: level.slug }));
}

export function generateMetadata({ params }) {
  const level = getCourseLevel(params.level);
  return {
    title: level ? level.title : "Courses",
  };
}

export default function CourseLevelPage({ params }) {
  const level = getCourseLevel(params.level);

  if (!level) {
    notFound();
  }

  const totalCourses = level.semesters.reduce(
    (sum, semester) => sum + semester.courses.length,
    0
  );

  return (
    <div className="page-main">
      <PageHero
        eyebrow="Courses"
        title={level.title}
        description={level.overview}
        badge={{
          title: "Course entries",
          body: totalCourses
            ? `${totalCourses} course records are currently listed on this page.`
            : "Course entries for this level will appear here.",
        }}
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Semester Structure"
            title={`${level.title} course list`}
            description="Units, lecturers, and downloadable materials are organised under each semester."
          />

          {level.semesters.map((semester) => (
            <CourseSemesterBlock key={semester.name} semester={semester} />
          ))}
        </div>
      </section>
    </div>
  );
}
