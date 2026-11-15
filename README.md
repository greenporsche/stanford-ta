# BeMyTA: your personal teaching assistant

BeMyTA is being built to help learners understand course content, work through misconceptions and apply what they learn, in high school and higher education.

**Today, BeMyTA offers a Stanford course map; the personal teaching experience is still being built.** The map covers Stanford's artificial intelligence, mathematics and computer science courses, free for anyone studying them on their own. It shows learning routes, prerequisites with their sources, when each course runs and who teaches it, and links to free lectures and materials.

**An unofficial, independent student project. Not affiliated with or endorsed by Stanford University.** Course names and numbers belong to Stanford; this site links to Stanford's own public pages and uses facts from its catalogue.

## How the Stanford map is built

- The map is a static site built with Vite, React and React Flow.
- The course data lives in [`atlas/`](atlas/): one Markdown note per subject and `course-graph.json`. See [`atlas/README.md`](atlas/README.md) for sources and method.
- Terms, teachers and offering history come from Explore Courses, Stanford's catalogue, as trimmed facts in [`src/catalogue/`](src/catalogue/) (built by `tools/build_public_catalogue.py`; no course descriptions, staff IDs or enrolment figures).

## Run it locally

```sh
npm ci
npm run dev      # development server
npm run build    # production build in dist/stanford/, followed by the public-data check
```

The site is hosted on Vercel at bemyta.com/stanford/, rebuilt on every push to `main` (settings in `vercel.json`; the build writes to `dist/stanford/`).
