## Project structure

- The site is one page: `src/routes/index.tsx` composes sections from `src/components/site/`, and nav links scroll to them, because the owner asked for a single flowing page.
- Clinic content (contact, doctors, stats, quotes, booking link) lives in `src/lib/site.ts`, so facts change in one place.
- Every booking action goes through `BookButton`, so its destination is decided once.
- The particle portrait is a hand-written WebGL engine in `src/lib/particle-portrait.ts`, not a library, to keep thousands of dots smooth on phones.
- The exploded view is CSS transforms driven by one `--e` variable set from scroll, so no 3D library is loaded.
