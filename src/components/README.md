# TARWOT components

Small, screen-agnostic building blocks shared by every TARWOT screen.
They are deliberately "dumb": no data fetching, no routing, no page layout.
All visual values come from the `--tarwot-*` tokens in `design-system/tokens.css`
(with literal fallbacks so a component still renders in isolation).

```tsx
import { Button, Card, SectionHeading, SearchField } from './components';
import { IconSearch } from './components/icons';
```

## API

| Component | Key props |
| --- | --- |
| `AchievementTile` | `icon`, `name`, `date`, `tone` (`orange` \| `cyan`), `locked` |
| `Avatar` | `src`, `alt`, `size` (px, default 48) |
| `Badge` | `tone` (`unlocked` \| `progress` \| `ui` \| `coding` \| `graphic` \| `neutral`), `icon` |
| `BarChart` | `data: { label, value, height }[]`, `ariaLabel` |
| `Brand` | TARWOT mark + wordmark lockup |
| `Button` | `size` (`md` \| `sm` \| `share`), `icon`, `iconRight`; add `tw-btn--ghost` for secondary |
| `Card` | `as`, `flex` (equal-width flex child) |
| `CourseCard` | `tag`, `tagLabel`, `duration`, `title`, `description`, `meta`, `progress`, `cta`, `href`, `onOpen` |
| `Divider` | hairline rule |
| `Donut` | `percent`, `value`, `centerLabel`, `caption`, `label` |
| `EmptyState` | `icon`, `title`, `body`, `action` |
| `IconButton` | `dot` (notification dot) |
| `InsetBox` | sunken panel used inside cards |
| `LessonRow` | `index`, `title`, `status` (`done` \| `current` \| `todo`), `meta`, `duration`, `href`, `onOpen` |
| `Link` | `variant` (`accent` \| `teal` \| `subtle`), `icon` |
| `Page` | `eyebrow`, `title`, `subtitle`, `actions`, children — shared inner-page frame |
| `ProgressBar` | `percent`, `label` |
| `SearchField` | native input props (`placeholder`, `aria-label`, …) |
| `SectionHeading` | `title`, `action`, `as` (`h2` \| `h3`) |
| `StatBox` | `icon`, `label`, `value`, `note`, `tone` (`orange` \| `cyan`) |
| `Tabs` | `items: { id, label, count? }[]`, `value`, `onChange`, `ariaLabel` |
| `Text` | `variant` (`body` \| `sm` \| `xs`), `as` |
| `TopNav` | `items: NavItem[]`, `brand`, `avatarSrc`, `onNavigate`, `notifications` |

`icons.tsx` exports every inline SVG used so far (search, bell, nav icons,
arrows, stat icons, `BrandMark`). When real icon assets arrive, swap the
implementations there and the call sites stay unchanged.

## Files

```
src/components/
  components.css     all .tw-* component styles (imported once in main.tsx)
  icons.tsx          inline SVG icon set + BrandMark
  index.ts           barrel exports
  *.tsx              one component per file
```
