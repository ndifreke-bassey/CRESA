export function CourseSemesterBlock({ semester }) {
  return (
    <section className="semester-block">
      <div className="semester-head">
        <h2>{semester.name}</h2>
      </div>

      {semester.courses.length ? (
        <div className="course-card-grid">
          {semester.courses.map((course) => (
            <article key={course.code} className="course-card">
              <div className="course-topline">
                <span className="course-code">{course.code}</span>
                <span className="course-unit">Unit: {course.unit}</span>
              </div>
              <h3>{course.title}</h3>
              {course.note ? <p>{course.note}</p> : null}
              <div className="course-meta-list">
                <span>Semester: {course.semester}</span>
                <span>Lecturer: {course.lecturer}</span>
                <span>
                  Materials:{" "}
                  {course.materials.length ? `${course.materials.length} file(s)` : "Not uploaded yet"}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <strong>Course list</strong>
          <p>{semester.emptyState}</p>
        </div>
      )}
    </section>
  );
}
