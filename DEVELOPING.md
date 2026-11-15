# Developing BeMyTA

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
