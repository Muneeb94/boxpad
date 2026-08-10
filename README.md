# BOXpad — Front-End Assessment

An implementation of the BOXpad inbox dashboard from the provided Figma file, including the
animated boot sequence described in the Figma comments.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · zero runtime dependencies beyond React.

---

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script            | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Dev server with HMR                     |
| `npm run build`   | Typecheck (`tsc -b`) + production bundle |
| `npm run preview` | Serve the production build locally      |
| `npm run lint`    | oxlint                                  |

Requires Node 20+. No environment variables — the APIs are public.

---

## What the app does

On load the app shows the **"Extracting Information…"** splash. Four honeycomb icons each own one
dashboard panel and one API request. As each request resolves, that icon lights up, flies to its
panel, fades out, and the panel populates — the dashboard assembles section by section rather than
appearing all at once behind a single spinner.

This sequence is the substance of the assignment: every comment in the Figma file describes part of
it.

### Figma comment coverage

| # | Comment                                                                                       | Where it's implemented                                     |
| - | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1 | "This outline will be slightly animated too"                                                    | `outline-pulse` keyframe on the selected hexagon — `Honeycomb.tsx`, `index.css` |
| 2 | Selected honeycomb gets a gradient highlight; content below shows a loading state; once data is ready the icon animates to its section and fades in; the section then populates | `useBootSequence.ts` (`idle → selected → flying → ready`), `Honeycomb.tsx` |
| 3 | "Make the glowing blue lines in the background … circular pattern animation"                    | Counter-rotating conic-gradient rings — `SplashBackdrop.tsx` |
| 4 | "Have a GIF here" (+ reply: the GIF has a black background)                                     | `GlowRing.tsx` — see *Assumptions* below                     |
| 5 | Dashboard first loads in a skeleton state; each icon's data populates its section               | Per-panel skeletons + `landed()` gating in `App.tsx`         |

---

## APIs used

All data comes from **[DummyJSON](https://dummyjson.com)** (public, no key). One request per
honeycomb icon:

| Section       | Endpoint                                                  | Feeds                                     |
| ------------- | --------------------------------------------------------- | ----------------------------------------- |
| Inbox         | `GET /users?limit=8&select=firstName,lastName,company`     | Sidebar teams, users, channels            |
| Inbox (count) | `GET /users?limit=1&select=id`                             | The real `All` total (208) and `Unassigned` |
| Conversations | `GET /users?limit=10` + `GET /posts?limit=10`              | Chat list — names from users, previews from posts |
| Chat thread   | `GET /comments?limit=8&select=body,user`                   | Message bubbles                           |
| Details       | `GET /users/{id}?select=firstName,lastName,email,phone,company` | Contact Data, Chat Data                |

Requests are issued **in parallel** on mount; only the animation is sequential, so total boot time
is bounded by the slowest request rather than their sum. `details` is the one dependency — it waits
for `conversations` to supply a contact id.

Every request is abortable (`AbortController`, cancelled on unmount) and every panel renders its own
loading, error, and empty states. A failure in one section shows an inline **Try again** in that
panel only; the other three still load.

---

## Project structure

```
src/
├─ components/
│  ├─ icons.tsx           # inline SVG icon set (no icon package)
│  └─ ui/                 # Avatar, Chip, CollapsibleSection, ErrorState,
│                         # IconButton, Panel, Skeleton — presentational only
├─ features/
│  ├─ boot/               # the splash + choreography
│  │  ├─ BootSplash.tsx      # overlay composition
│  │  ├─ Honeycomb.tsx       # hexagon, highlight, flight to its panel
│  │  ├─ GlowRing.tsx        # centre ring (GIF stand-in)
│  │  ├─ SplashBackdrop.tsx  # gradient field + rotating streaks
│  │  ├─ sections.ts         # icon → panel map, positions, timings
│  │  └─ useBootSequence.ts  # the state machine
│  ├─ conversations/      # chat list + search
│  ├─ details/            # right-hand details panel
│  ├─ inbox/              # left sidebar
│  ├─ shell/              # TopNav, MobileViewSwitcher
│  └─ thread/             # messages, bubbles, composer
├─ lib/
│  ├─ api/client.ts       # fetch wrapper, ApiError, abort handling
│  ├─ api/endpoints.ts    # DummyJSON → domain model mapping
│  └─ cn.ts               # class joiner
├─ types/                 # domain model, decoupled from API shapes
└─ index.css              # Tailwind v4 @theme tokens + keyframes
```

Design tokens (colours, radii, motion) live in `@theme` in `index.css` and were **sampled pixel-by-pixel
from the Figma exports** in `docs/design/` — e.g. app background `#EFF0EB`, brand `#007AEC`, outbound
bubble `#EDE3FD`, note `#F5E096`. They surface as ordinary Tailwind utilities (`bg-app`,
`text-muted`, `bg-bubble-out`), so there are no arbitrary hex values scattered through the
components.

---

## Responsiveness

- **≥ 1024px** — the four-column layout from the design; each column scrolls independently.
- **< 1024px** — a segmented view switcher replaces the columns and shows one panel at a time
  (Inbox / Chats / Chat / Details). Picking a conversation jumps to the Chat view.
- Nav tab labels collapse to icons below `lg`; the user's name hides below `sm`.
- The boot animation adapts: when a panel is off-screen the honeycomb flies to its tab instead.

---

## Assumptions

1. **The centre ring GIF isn't in the handoff.** Comment #4 says "Have a GIF here" and a reply notes
   it ships on a black background. `GlowRing.tsx` is a CSS/SVG stand-in built to the same spec, and
   already carries `mix-blend-screen` — the property that knocks out a black matte against the dark
   splash. Dropping the real asset in is a one-line swap, documented in the file.
2. **Typeface.** Dev Mode inspection is gated on this Figma file, so the exact font couldn't be read.
   **Plus Jakarta Sans** is used as the closest match to the geometric, double-storey-`a` letterforms
   in the exports. It's a single token (`--font-sans`) if it needs correcting.
3. **DummyJSON carries no timestamps.** Message and conversation times are derived deterministically
   from record ids (`clockFromId`) so they stay stable across renders and match the design's
   `23:23` / `22:47` style rather than reshuffling.
4. **Teams/labels/notes.** DummyJSON has no equivalent, so teams are grouped from `company.department`
   (real API data), while contact labels, notes and "Other Chats" use the design's fixed values.
5. **Responsive layout is not in the Figma.** Only desktop frames were provided; the mobile pattern
   above is my own and is the main place I'd want direction if it differs from intent.
6. **Composer is local-only.** DummyJSON has no write endpoint that persists, so sending clears the
   field rather than faking a success response.
7. **The three `Inbox Dashboard` frames** in the Figma page are near-identical; the loaded dashboard
   was built from the one carrying the comments, cross-checked against the exports.

---

## Reference exports

`docs/design/` holds the three Figma frames used for implementation and colour sampling:
`home-landing.png` (splash), `Inbox Dashboard.png` (loaded), `Loading Skeleton.png` (skeleton).
