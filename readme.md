# CRESA Department Website

This repository now contains the rebuilt official website MVP for the Department of Computer and Robotics Education, University of Uyo.

## Current Stack

- Next.js
- React
- Static export for deployment
- File-based content structure

## Main Sections in the MVP

- Home
- About
- Courses
- Staff
- Student Executives
- Gallery / Projects
- Contact
- Search
- Admin workflow page

## Where to Update Content

- `content/site.js`
- `content/about.js`
- `content/announcements.js`
- `content/courses.js`
- `content/staff.js`
- `content/student-executives.js`
- `content/resources.js`
- `content/gallery.js`
- `content/checklist.js`

## Existing Real Content Already Carried Over

- Department identity and logo
- Homepage summary text from the live site
- Existing homepage notice content
- 100 Level and partial 200 Level course data from the live site
- HOD entry from the live site
- Existing student leader entries from the live site

## Still Pending

- Official department history
- Mission and vision
- Full staff directory
- Full executive directory
- Official contact details
- Resource files
- Gallery media

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Netlify is configured to publish the static export from `out/`.
