# Public CV PDFs

Only **public** CVs go here: they are downloadable by anyone.

- ❌ No references' contact details (write "References available on request").
- ❌ None of the banned references in `src/data/profile.test.js`.
- ✅ Then add the entry in `src/data/resumeRoles.js` and run `npm run generate:resume-previews`.

`src/data/resumes.test.js` scans every PDF here and fails the build if a rule is broken.
