import { aboutContent } from "../content/about";
import { adminCollections, quickLinks, siteMeta } from "../content/site";
import { announcements } from "../content/announcements";
import { courseLevels } from "../content/courses";
import { staffDirectory } from "../content/staff";
import { studentExecutives } from "../content/student-executives";
import { resourceGroups } from "../content/resources";
import { galleryEntries } from "../content/gallery";

export {
  aboutContent,
  adminCollections,
  announcements,
  courseLevels,
  galleryEntries,
  quickLinks,
  resourceGroups,
  siteMeta,
  staffDirectory,
  studentExecutives,
};

export function getCourseLevel(slug) {
  return courseLevels.find((level) => level.slug === slug);
}

export function buildSearchIndex() {
  const courseEntries = courseLevels.flatMap((level) =>
    level.semesters.flatMap((semester) =>
      semester.courses.map((course) => ({
        id: `${level.slug}-${course.code}`,
        type: "Course",
        title: `${course.code} - ${course.title}`,
        description: `${level.title} - ${semester.name} - Unit: ${course.unit} - Lecturer: ${course.lecturer}`,
        href: `/courses/${level.slug}`,
      }))
    )
  );

  const staffEntries = [
    staffDirectory.hod,
    ...staffDirectory.lecturers,
    ...staffDirectory.advisers,
    ...staffDirectory.support,
  ].map((person, index) => ({
    id: `staff-${index}`,
    type: "Staff",
    title: person.name,
    description: person.role,
    href: "/staff",
  }));

  const executiveEntries = studentExecutives.map((person, index) => ({
    id: `exec-${index}`,
    type: "Executive",
    title: person.name,
    description: person.role,
    href: "/student-executives",
  }));

  const resourceEntries = resourceGroups.flatMap((group) =>
    group.items.map((item, index) => ({
      id: `resource-${group.title}-${index}`,
      type: "Resource",
      title: item.title,
      description: `${group.title} - ${item.type}`,
      href: "/#resources",
    }))
  );

  const announcementEntries = announcements.map((item) => ({
    id: item.id,
    type: "Announcement",
    title: item.title,
    description: `${item.category} - ${item.target} - ${item.date}`,
    href: "/#announcements",
  }));

  const gallerySearchEntries = galleryEntries.map((item, index) => ({
    id: `gallery-${index}`,
    type: "Gallery",
    title: item.title,
    description: `${item.category} - ${item.summary}`,
    href: "/gallery",
  }));

  return [
    ...courseEntries,
    ...staffEntries,
    ...executiveEntries,
    ...resourceEntries,
    ...announcementEntries,
    ...gallerySearchEntries,
  ];
}
