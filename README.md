# TARWOT

TARWOT V1 (**Browser Only**) desktop app, rebuilt from the Figma file
[`d3684PaY8URZpONTUo3OUi`](https://www.figma.com/design/d3684PaY8URZpONTUo3OUi/TARWOT) — page **V1 (Browser Only)**,
at 1728×1117 per frame.

The dashboard, Library, course detail and lesson reader are matched to their Figma frames. The
remaining screens are working, data-driven prototypes; the full set of V1 desktop frames has been
exported for the continued fidelity pass (see [Figma V1 inventory](#figma-v1-inventory)).

This project is separate from the GeoField app that lives in the parent directory.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:4174
npm run build
npm run typecheck
```

When cloning this repo, use `git clone --recurse-submodules` so `design-system/tokens.css` is present.

## Layout

```
src/
  main.tsx                    entry, imports design-system tokens + base + component + page CSS
  App.tsx                     app shell: top nav, hash router, route transitions, toasts
  app.css                     inner-page layouts (Explore, Course, Lesson, Library, …) + motion
  app/
    router.tsx                dependency-free hash router (`useRoute`, `navigate`, `href`, `Link`)
    progress.ts               completed-lesson store (localStorage + useSyncExternalStore)
    toast.tsx                 toast store + `ToastHost`
  data/
    catalog.ts                courses, lessons, achievements, challenges, portfolio projects
    portfolio.ts              portfolio content + profile data
    search.ts                 recent searches + search result records
  screens/
    HomeScreen.tsx            dashboard (Figma frame 239:6114)
    ExploreScreen.tsx         catalog with search + discipline filters
    CourseScreen.tsx          skill detail + curriculum path + progress cards
    LessonScreen.tsx          lesson content view with module sidebar + completion flow
    LibraryScreen.tsx         continue-learning, notes and curriculum roadmap
    PortfolioScreen.tsx       public URL, profile, featured projects
    PortfolioAddScreen.tsx    add project flow with insert/text/link blocks
    PortfolioEditScreen.tsx   edit portfolio + Add Link modal
    PortfolioProjectScreen.tsx project detail view
    ProfileScreen.tsx         editable profile & settings with validation
    SearchScreen.tsx          empty search / quick tips / recent searches
    SearchResultsScreen.tsx   results, filters, sort and match count
    NotificationsScreen.tsx   notification tabs, cards and mark-all-read
    AchievementsScreen.tsx    unlocked + locked badges with progress
    ReportScreen.tsx          KPIs, donut, study-hours chart, recent completions
  components/DiscoverArt.tsx  shared decorative collage for search/notifications
  home-dashboard-desktop.css  dashboard layout only (fluid, 3-up desktop rows)
  search-notifications.css    search, results and notification panel styles
  base.css                    document reset
  components/                 reusable UI pieces (see components/README.md)
    components.css            all .tw-* styles + interaction/motion styles
    Breadcrumbs.tsx           compact breadcrumb trail with real in-app links
    icons.tsx                 inline SVG icons + brand mark
    index.ts                  barrel exports
    Button.tsx … TopNav.tsx   one component per file
design-system/                git submodule → davidmabadejeui/tarwot-design-system
  tokens.css                  --tarwot-* design tokens (published repo copy)
  tokens.md / preview.html    token docs / preview
design-specs/
  home-dashboard-desktop.svg  exported frame (source of geometry/copy)
  figma-dom.json              harvested node geometry + copy (383 named nodes)
  figma-all.json              geometry incl. unnamed surfaces (440 nodes)
  outline-full.txt            readable frame structure / colors
  ocr-figma.json              OCR-recovered labels (nav/buttons/stats)
  figma-export-all/           SVG export of all 33 V1 desktop frames
  renders/                    2x PNG renders + OCR JSON for each desktop frame
  layouts/                    per-frame SVG geometry dumps
public/
  frame-image-0.jpg           avatar image extracted from the frame
figma-export/                 Figma JSON export plugin (manifest/code/ui)
scripts/                      SVG/geometry extraction + OCR helpers
```

## Routes & flows

Hash routing keeps the build dependency-free and works on any static host.

| Route | Screen |
| --- | --- |
| `#/` | Dashboard |
| `#/explore` | Catalog (accepts `?q=`) |
| `#/course/:slug` | Course detail |
| `#/lesson/:slug` | Lesson reader |
| `#/library` | Library (in progress / saved / completed) |
| `#/portfolio` | Portfolio |
| `#/portfolio/project/:id` | Portfolio project detail |
| `#/portfolio/add` | Add project |
| `#/portfolio/edit` | Edit portfolio |
| `#/profile` | Profile & settings |
| `#/search` | Search |
| `#/search/results?q=…` | Search results |
| `#/notifications` | Notifications |
| `#/achievements` | Achievements |
| `#/report` | Progress report |
| `#/welcome` | Welcome / value proposition |
| `#/login` | Login |
| `#/verify` | Email verification |
| `#/onboarding/skills` | Onboarding: skill selection (step 1/5) |
| `#/onboarding/experience` | Onboarding: experience level (step 2/5) |
| `#/onboarding/account` | Onboarding: create account (step 3/5) |
| `#/onboarding/profile` | Onboarding: profile setup (step 4/5) |
| `#/onboarding/notifications` | Onboarding: notification preferences (step 5/5) |
| `#/onboarding/complete` | Onboarding: complete |

Course document import (prep pipeline):
- Library includes an **Import course** action that accepts `.json`, `.md`, `.markdown`, or `.txt` course documents.
- Parsed courses are stored in `localStorage` (`tarwot.imported-courses.v1`) and merged into the live catalog used by Explore/Course/Lesson/Report screens.
- JSON supports a course object, an array of courses, or `{ "courses": [...] }` with `title`, `tag/category`, `level`, `duration`, `description`, and `lessons[]`.
- Markdown/text supports a heading/title plus metadata lines (`Tag`, `Level`, `Duration`, `Description`) and lesson lines/headings (`Lesson 1: ... (12 min, reading)`).

Wired flows:

- Dashboard **Resume** → next unfinished lesson; **Browse Catalog** → Explore; **Start** on a
  recommendation → course; **Manage Public View** → Portfolio; **View Trophy Hall** → Achievements;
  **See Report** → Report.
- Explore card → course → lesson. Lesson **Mark complete & continue** advances to the next lesson,
  writes progress to `localStorage`, shows a toast and updates the dashboard donut/caption.
- Library **Continue** resumes the next unfinished lesson; lesson completion updates the dashboard donut/caption.
- Progress state is shared through `src/app/progress.ts`, so every screen reflects the same completion data.
- Breadcrumbs on every screen link back through Home / Library / course; the current page is plain text.
- Top nav search and bell icons open `#/search` and `#/notifications`; selecting the dashboard search bar
  opens the same `#/search` screen. Submitting a query on the search screen opens `#/search/results?q=…`.
- Search filters/sort update the match count, and recent searches can be reused or removed.
- Profile fields are read-only until **Edit Profile** is selected. The action changes to **Editing** while
  unchanged, then **Save Changes** once a field changes. Validation errors appear inline and in a banner.
- The public `tarwot.dev/p/…` link is derived from the full name and updates as it is edited.
- Delete Account shows a permanent-action warning and validates the confirmation email; invalid/mismatched
  emails show field and form-level errors.
- Onboarding screens are connected as a step flow (`skills -> experience -> account -> profile -> notifications -> complete`) with progress, skip/continue actions, and a Start Learning handoff to the dashboard. Welcome/login/verify routes are also wired for the browser-only entry flow.

## Figma V1 inventory

Exported from page **V1 (Browser Only)** on 2026-12-13. All entries are 1728×1117 desktop frames;
mobile variants are in the same export but not part of this build.

**Onboarding / auth**

`Splash Screen` · `Welcome Value Proposition` · `Onboarding Skill Selection` ·
`Onboarding Experience Level` · `Onboarding Create Account` · `Verify Email Phone` ·
`Onboarding Profile Setup` · `Onboarding Notification Preferences` · `Onboarding Complete` ·
`Login`

**Home / discovery**

`Home Dashboard` · `Home Dashboard (Empty State)` · `Notifications` · `Search` ·
`Search Results` · `Skill Discovery Browse` · `Skill Detail Overview` ·
`Skill Detail Learning Path Level Overview` · `Skill Detail Progress View Recommended Skills`

**Lessons**

`Lesson Library & List Module` · `Lesson List Content View` · `Lesson Video Content View` ·
`Lesson Audio Content View` · `Lesson Quiz Complete` · `Lesson Complete View`

**Portfolio / profile**

`Portfolio Overview` · `Portfolio Project Details` · `Portfolio Add Project` ·
`Portfolio Add Project (Insert Block)` · `Portfolio Add Link` · `Portfolio Edit` · `Profile`

A mobile cap (`Splash Screen Mobile` plus mobile variants of every screen) also exists in the file.

## Motion

- Route enter fade/slide, staggered card rise on inner pages, card hover lifts, button press,
  nav underline, and toast slide-in.
- All transitions respect `prefers-reduced-motion: reduce`.


## Notes

- There is no Practice screen in V1: it does not exist in the Figma file, so it is not routed or linked.
- Icons are placeholders drawn as inline SVG (icons were intentionally skipped in the first pass).
- Shared atoms/molecules live in `src/components/` and use the `tw-*` class prefix; page files keep
  their own `hdd-*` layout classes.
- Typography uses the `--tarwot-*` font tokens (`Asta Sans` headings, `General Sans` body); the exported SVG
  had outlined text, so sizes were matched against measured text bounds.
- The two primary card rows stay 3-across on desktop and reflow only at `<= 980px`.
