# TARWOT â€” Product Design Documentation

## 1. Product overview
TARWOT is a browser-first learning product for design and tech learners. It helps a learner choose a learning focus, follow structured courses, track progress, earn trophies, build a public portfolio, and review personal learning activity.

The product is intentionally calm, clear, and progress-oriented:
- **Brand blue** (`#007BA7` / tarwot accent tokens) is used for primary CTAs, active navigation, focus, progress, and key highlights.
- **Surface/layout neutrals** keep content readable and reduce noise.
- **Cards** group one decision or one kind of information.
- **Empty states** explain what is missing and give the next action.

## 2. Design system

### Core visual tokens (TARWOT colors)
- **Brand blue / primary action**: `--tarwot-color-accent-500 #007BA7` (hover `#006a91`, active/deep `#005777` / `#003446`). Used for primary CTAs, active nav, links, focus rings, progress fills, chart/value highlights, and key icons.
- **Brand support tints**: `--tarwot-color-brand-*` teal/cyan tints for soft surfaces, selected states, info highlights, and subtle emphasis (never replacing readable text contrast).
- **Text**: heading `#00040d`, body `#33363d` / `#4e4f54`, placeholder/meta `#8a8c90`. Text stays neutral; blue is reserved for action/emphasis.
- **Surfaces**: page `#fafafa`, card `#ffffff`, inset/subtle surface `#f7f7f8` / `#f0f1f2`.
- **Borders**: default light `#e8e8e8` / `#dcdcdc`; accent-tinted borders (`rgba(0,123,167,...)` / `#c9dce5`) for focus, selected, or brand-framed cards.
- **Status**: success/complete `#00A86B` (and soft tint), destructive `#c33`/red only for irreversible actions, warning/attention amber where needed.
- **Typography**: Asta Sans (headings), General Sans (body/UI).
- **Radius**: 6-12px for controls/cards; rounded pills for tags.
- **Motion**: subtle hover/focus/transition; respect reduced-motion.

### Color use cases
| Color/token | Use case | Do not use for |
|---|---|---|
| Brand blue `#007BA7` | Primary buttons, active nav/link, focus ring, progress bars, selected tab/indicator, key metric accents | Large body text blocks, destructive actions |
| Brand blue tint | Selected chip/card background, soft highlight panels, hover/focus wash | Primary readable text |
| Dark blue `#003446` | High-emphasis link text on light surfaces (e.g. footer links), pressed states | Default body copy |
| Neutrals (`#00040d`/`#4e4f54`/`#8a8c90`) | Headings, body, metadata, helper text | Primary action color |
| Surface whites/grays | Page/card/inset backgrounds, dividers | Brand/action meaning |
| Green `#00A86B` | Completion, unlocked/success, positive status | Generic decoration |
| Red | Delete/destructive confirmation only | Normal actions |

### ShadCN design system use cases (shadcn-test build)
The `tarwot/shadcn-test/` build is an isolated reference using stock shadcn/ui primitives + Tailwind utilities (no `tw-*`/`ob-*`/Figma CSS). TARWOT brand is applied via shadcn theme tokens in `src/index.css`.

- **Theme tokens**: `--primary` / `--ring` / `--sidebar-primary` / `--chart-1` map to TARWOT brand blue; `--accent` is a soft blue tint; neutrals/borders carry a cool blue-gray cast for cohesion.
- **Button**: `default` = primary brand CTA (Resume, Save, main action); `outline` = secondary action (Share); `ghost` = low-emphasis nav/icon action; `link` = inline footer action (?Manage Public View?, ?View Trophy Hall?); `destructive` = irreversible action.
- **Card / Separator**: Card groups one decision or data set (continue learning, courses, portfolio, study velocity, achievements); Separator divides header/body/footer regions.
- **Tabs / TabsList / TabsTrigger**: section/view switching (Library filter, course/report tabs) with active state using primary token.
- **Input + Select (styled native)**: search and range controls (Study Velocity Daily/Weekly/Monthly); focus ring uses brand `--ring`.
- **Progress / chart**: ProgressLine/BarChart use primary for fill; zero values show a small baseline bar and `0h` label for clarity.
- **Badge**: metadata/status (level, tag, state) with neutral/soft styling; not a primary CTA.
- **Avatar**: profile identity in nav/profile surfaces.
- **Breadcrumb**: location context on inner pages.
- **Toast (Sonner)**: success/error/info feedback, including trophy unlocks.
- **Empty**: no-data states with icon + explanation + next CTA.

### Responsive behavior
- Desktop content uses max-width page containers with 3-column card grids where appropriate.
- Mobile keeps content single-column; top navigation becomes a centered icon+label tab bar (Facebook-style icon row above labels) with an active brand underline.
- Onboarding/login cards are centered horizontally and vertically on all screen sizes.

### CTA rules
- **Primary CTA** (solid brand blue): the main action on a screen (Continue, Save, Log in, Browse courses, Add project).
- **Secondary/ghost CTA**: safe alternatives (Back, Skip, Cancel, View details).
- **Destructive CTA**: red only for irreversible actions (Delete account/project).
- Disabled CTAs are visibly muted and non-interactive.

## Repo Root / File Context
Use these source locations when implementing or auditing the product behavior described in this document.

- src/main.tsx: app entry; mounts React and global styles.
- src/App.tsx: route map, top navigation wiring (itemsFor()), view transitions, toast host, and not-found fallback.
- src/app/router.tsx: hash routing (href, 
avigate, useHashRoute), route parsing, and page title updates.
- src/app/progress.tsx: completion state and course progress (	arwot.progress.v1), useCourseProgress, useTotals, useActiveCourse.
- src/app/studyHours.tsx: Study Velocity local tracking (	arwot.study-hours.slots.v1), 4-hour slot keys, Daily/Weekly/Monthly range data.
- src/app/achievements.tsx: trophy definitions, unlock rules/tiers, XP/level computation, milestone copy.
- src/app/courses.tsx / src/app/portfolio.tsx / src/app/toast.tsx: local course/portfolio state and notification dispatch.

### Screen ownership
- src/screens/HomeScreen.tsx: Dashboard. Renders Continue Learning (only when progress exists), Courses, Portfolio, Achievements & Milestones (4-badge grid), Study Velocity (range select + chart), Progress, and Recommended Learning.
- src/screens/LibraryScreen.tsx: Library. Continue Learning, Lesson Notes (view/edit/delete modal), Module details with lesson states, Curriculum Roadmap, and Alert no-match state.
- src/screens/LessonScreen.tsx: Lesson content/article view, module sidebar, completion CTA, related lessons.
- src/screens/CourseScreen.tsx: Course detail/progress view and course-level actions.
- src/screens/ExploreScreen.tsx: Catalog exploration and course discovery.
- src/screens/SearchScreen.tsx / src/screens/SearchResultsScreen.tsx: search entry and results.
- src/screens/ReportScreen.tsx: progress report KPIs/charts/recent completions and export action.
- src/screens/AchievementsScreen.tsx: Trophy Hall detail view.
- src/screens/ProfileScreen.tsx: profile/settings and Trophy Hall entry.
- src/screens/PortfolioScreen.tsx, PortfolioAddScreen.tsx, PortfolioEditScreen.tsx, PortfolioProjectScreen.tsx: portfolio list/manage/detail flows.
- src/screens/NotificationsScreen.tsx: notifications view.
- src/screens/OnboardingScreens.tsx: onboarding/login flow.

### Shared UI and styling
- src/components/TopNav.tsx: desktop nav (centered links) + mobile drawer behavior.
- src/components/Button.tsx and src/components/ui/button.tsx: button primitive and icon sizing (size-3/size-3.5/size-4 rules).
- src/components/ui/alert.tsx: shadcn Alert used for empty/error/notification states.
- src/components/ui/badge.tsx: badge primitive.
- src/components/icons.tsx: lucide icon mapping and shared icon sizes (nav 20px, default 16px, small chevron 12px).
- src/components/components.css: shared component styles (cards, nav, charts, alerts/toast wrappers, icon sizing).
- src/app.css: page/screen layout, Library split-scroll layout, report layout, responsive rules.
- src/home-dashboard-desktop.css: Home dashboard card geometry, 4-badge achievements grid, Study Velocity/Progress spacing.
- src/onboarding.css, src/search-notifications.css, src/portfolio.css: flow-specific styling.
- src/data/catalog.ts / src/data/courseImport.ts: course catalog and imported structured curricula.

### Reference build (visual parity)
- shadcn-test/src/screens/LibraryScreen.tsx and shadcn-test/src/components/ui/*: isolated shadcn reference build used for icon/text/alert/layout parity decisions.
## 3. Navigation and global UI

### Top navigation (desktop + mobile)
- Center-aligned brand, centered nav links, centered action area.
- Items: Home, Explore, My Library, Portfolio.
- Active item uses brand blue text + underline indicator.
- Actions: search, notifications (dot when present), profile avatar/menu.
- Why: keeps wayfinding consistent and makes the current area obvious.

### Breadcrumbs
- Show location context on inner pages (Explore > Course > Lesson, Portfolio > Project, etc.).
- Why: reduces disorientation and provides quick back-navigation.

### Toasts / feedback
- Success/info/error toasts confirm actions (saved, copied, completed, unlocked trophy).
- Trophy unlocks emit celebratory success toasts.
- Toasts are queued/deduped so multiple unlocks are visible.

### Empty states
- Used when there is no progress, no notes, no projects, no results, etc.
- Each includes icon + short explanation + next CTA.
- Why: avoids dead ends.

## 4. Entry & onboarding flow

### Onboarding Welcome (`/onboarding`)
- Card: TARWOT brand, progress dots, "Welcome to TARWOT", value prop, illustration.
- CTAs: **Get Started** (primary) -> Skill Selection; **I already have an account** -> Login.
- Why: sets expectation and offers both new and returning paths.

### Skill Selection (`/onboarding/skills`)
- Progress shows step 1 active.
- Card: title "What do you want to learn?"; selectable skill chips (Graphic Design, PHP, Javascript, NodeJS, Social Media Marketing, Video Editing, Ruby on Rails, Film Making, Others).
- "Other" reveals a text field.
- CTAs: Back; **Continue** saves selected skills.
- Why: personalizes recommendations/courses.

### Profile Setup (`/onboarding/profile`)
- Fields: Full Name, Email, Password/confirm or social options as designed.
- CTA: **Continue/Create account**.
- Why: creates identity for progress/portfolio.

### Verification (`/onboarding/verify`)
- Code/verification input with clear instructions.
- CTA: Verify / Resend.
- Why: confirms account ownership.

### Complete (`/onboarding/complete`)
- Success state with next-step CTA to Home/Explore.
- Why: clear transition into the product.

### Login (`/login`)
- Centered auth card: email/password, remember/forgot as available.
- Primary CTA: **Log in**. Secondary: link to onboarding/signup.
- Why: fast return for existing users.

## 5. Main app screens

### Home (`/home`)
- Purpose: daily dashboard.
- **Continue learning card**: active/started course, progress bar, next lesson CTA. Empty state prompts browsing courses.
- **Study velocity / weekly chart**: study minutes by day; empty/zero state for new users.
- **Achievements card**: unlocked trophy count, up to 2 featured trophies (unlocked or next locked), next-unlock progress, "View Trophy Hall" CTA.
- **Portfolio card**: share/view portfolio shortcut.
- **Stats**: lessons completed, hours, streak (real streak value), active track.
- Why: answers "what should I do next?" and shows momentum.

### Explore (`/explore`)
- Purpose: discover courses.
- Search/filter controls and course cards.
- Course card: title, category label, level, duration/lesson count, description, progress when started, CTA to open course.
- Why: catalog browsing and entry into learning.

### Course detail (`/courses/:slug`)
- Purpose: understand and start/resume a course.
- Shows course title, metadata (level, lessons, duration), description/outcomes, lesson/module list.
- Lesson rows show type/duration and completion state.
- CTA: Start/Continue lesson.
- No course import flow (courses are product-provided).
- Why: commits user to a structured path.

### Lesson (`/lesson/:slug`)
- Purpose: learning consumption.
- 35/65 layout: lesson content left, context/right rail as designed; internal scroll with fixed CTAs.
- CTAs: mark complete/next lesson, back to course.
- Progress updates immediately and feeds achievements/stats.
- Why: focused study with clear completion action.

### My Library (`/library`)
- Purpose: personal learning hub.
- Continue card when a course is in progress.
- Summary cards: lessons completed, courses completed, courses in library.
- Course grid with filter (All/Design/Tech), progress bars, open course.
- Study notes list with search and "Open lesson".
- No import/upload course UI.
- Why: resume learning and retrieve notes.

### Search (`/search`) and Results (`/search/results`)
- Purpose: find courses/lessons/content.
- Search input, results list/cards, empty/no-result state.
- Why: direct access for known intents.

### Notifications (`/notifications`)
- Purpose: learning reminders and achievement updates.
- Tabs/filters (all/learning/achievements as designed).
- Notification cards: icon, title, time, body, tag, action CTA.
- Streak reminder uses real streak value.
- Why: re-engagement without noise.

### Achievements / Trophy Hall (`/achievements`)
- Purpose: full gamification view.
- Hero: level, XP, progress to next level, unlocked count.
- Stat cards: modules finished, courses completed, day streak, projects uploaded.
- Category tabs: All, Modules, Courses, Streaks, Portfolio, Lessons.
- Trophy cards: tier (Bronze/Silver/Gold/Platinum), icon, name, requirement, XP, unlocked date or progress bar.
- Next unlock card with CTA.
- Why: makes progress tangible and rewards milestones.

### Progress Report (`/report`)
- Purpose: performance summary.
- KPI cards: lessons completed, time invested, day streak, current track.
- Charts/progress visuals (study/activity) and course progress.
- Why: reflection and motivation.

### Portfolio (`/portfolio`)
- Purpose: showcase learner work.
- Profile/owner card, public link copy, projects grid.
- User-uploaded projects appear as cards with remove action.
- Add project CTA.
- Why: turns learning into proof of work.

### Add/Edit Project (`/portfolio/add`, `/portfolio/edit/:id`)
- Purpose: create/update portfolio projects.
- Fields: title, description/media/links (as designed).
- Save validates required title and persists project; success toast; returns to portfolio.
- Why: simple publishing flow.

### Project detail (`/portfolio/project/:id`)
- Purpose: view a project.
- Shows project media/details and actions.
- Why: shareable proof artifact.

### Profile (`/profile`)
- Purpose: account and personal settings.
- Profile summary, editable fields, account/security controls.
- **Trophy Hall panel**: level, XP progress, recent/next trophies, next unlock, CTA to full Trophy Hall.
- Delete account area uses explicit destructive confirmation.
- Why: manage identity and see status.

## 6. Gamification rules
- **Module**: 4 completed lessons in the same course.
- **Trophies**:
  - Modules finished: 1 / 3 / 6 / 12
  - Courses completed: 1 / 3 / 6 / 10
  - Day streak: 3 / 7 / 14 / 30
  - Portfolio uploads: 1 / 3 / 5 / 10
  - Lessons completed: 1 / 10 / 25 / 50
- **Tiers**: Bronze, Silver, Gold, Platinum.
- **XP**: lesson completions + trophy XP; levels every 400 XP.
- **Unlock behavior**: evaluates on progress/streak/portfolio changes; stores unlock dates; shows toast.

## 7. Content/courses
- Courses are structured product content (not user-imported).
- Built-in structured courses from provided curricula:
  - **UI/UX Design for Beginners** (`ui-ux-design-for-beginners`, 27 lessons) - fundamentals, visual design, color/type, mobile-first layout, canvas basics.
  - **Introduction to Video Editing** (`complete-video-editing-zero-to-pro`, 16 lessons) - CapCut/VN + DaVinci Resolve workflow, pacing, color/audio, delivery, portfolio/client readiness.
  - **Videography and Cinematography** (`videography-and-cinematography`, 16 lessons) - exposure, composition, lighting, sound, movement, production, reel/pricing.
  - **introduction to Coding and Software Engineering** (`introduction-to-coding-and-software-engineering`, 16 lessons) - web/JS fundamentals, APIs, Node/SQL/auth, testing, CI/CD, portfolio, interviews.
- Additional catalog courses remain available as structured product courses (no user import flow).

## 8. Audio & Video course content views (course player)
Applies to structured media courses (especially Introduction to Video Editing and Videography and Cinematography).

### Layout
- Uses the same 35/65 lesson layout: left = module details/progress + lesson list + notes; right = lesson content with fixed footer actions.
- Breadcrumb: Explore/Library > Course > Lesson.
- Header actions: Previous / Next. Footer: section count + Complete & continue / Mark as incomplete.

### Video lesson view
- Hero media frame at top of article: poster/preview area with play affordance, VIDEO badge, lesson title, duration.
- Transport controls (visual): play, scrub/progress bar, elapsed/total time.
- Metadata pills: lesson type (Video lesson), course label, lesson position.
- Below media: course description, “What you’ll learn” (lesson objective), Up next card.

### Audio lesson view
- Used when lesson focus is audio/sound (e.g. sound capture/mixing lessons) or type is audio.
- Audio card: AUDIO badge, lesson title, short listening instruction, native <audio controls> player.
- Same metadata pills, learning summary, and completion flow as video lessons.

### States/behavior
- In Progress/Completed/Queued states shown in lesson list; current lesson highlighted.
- Completing updates progress, toasts, achievements/XP, and can advance to next lesson.
- Responsive: media frame stacks and scales on mobile; controls remain readable.

## 9. Accessibility & quality
- Semantic labels, keyboard-focus rings, visible active states.
- Color is not the only meaning (icons/labels/progress text included).
- Buttons/links have clear names; destructive actions confirmed.
- Layouts tested for desktop/mobile responsiveness.

