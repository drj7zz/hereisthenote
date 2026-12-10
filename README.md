# Here Is The Note

A student-run study library for the **Bachelor of Information Technology (BIT)** programme at
**Southcity College of Science and Technology, Birgunj, Nepal** — now a full Next.js app with a
dynamic **admin panel**.

- **Public site:** home, materials by semester, assignments, about, team, policy, contact.
- **Admin panel:** add/edit/delete semesters, resources, assignments and team profiles; edit all
  site text and policy blocks. No code changes needed for day-to-day updates.
- **Current release:** 1st Year · 1st Semester (Collection A) — 5 subjects. Everything else is
  marked "coming soon" and can be published from the admin panel.
- Materials are shared by teachers or drawn from publicly available sources. Assignments are
  written and published by **verified students**. Nothing is sold and nothing is claimed as the
  site's own. This is **not** an official college portal.

---

## Stack

- **Next.js 15** (App Router, TypeScript, React 19)
- **MongoDB** (driver `mongodb`) — optional. Without a connection string the app uses a local
  JSON store at `data/db.json` so it runs immediately.
- Plain CSS (`app/globals.css`) — the grey opaque liquid-glass theme, no CSS framework.
- HMAC-signed cookie session for admin auth (no third-party auth library).

---

## Getting started

```powershell
npm install
copy .env.example .env.local     # then edit .env.local
npm run dev                      # http://localhost:3000
```

Production:

```powershell
npm run build
npm run start
```

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead.

### Environment (`.env.local`)

| Variable | What it does |
|---|---|
| `MONGODB_URI` | Mongo connection string. **Leave empty to use the local JSON store.** |
| `MONGODB_DB` | Database name (default `hereisthenote`). |
| `ADMIN_USERNAME` | Admin panel username (default `admin`). |
| `ADMIN_PASSWORD` | Admin panel password. **Change this.** |
| `AUTH_SECRET` | 32+ random chars used to sign the session cookie. Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical/share metadata. |

`.env.local` is a local-only file and is excluded from Git. Copy `.env.example` to `.env.local`, then
set a strong `ADMIN_PASSWORD` and `AUTH_SECRET` before using the admin panel or deploying.

### Using MongoDB

1. Set `MONGODB_URI` in `.env.local` (local `mongodb://127.0.0.1:27017` or an Atlas URI).
2. Optionally seed the default data: `npm run seed`.
3. Restart the app. The admin panel and public pages now read/write MongoDB.

The JSON fallback is for preview only — it is not safe for concurrent users or production.

---

## Project structure

```
app/
├── layout.tsx                 # root layout + site metadata
├── globals.css                # all styling (liquid glass)
├── icon.svg                   # favicon
├── (site)/                    # public pages (fixed nav + footer)
│   ├── page.tsx               # home
│   ├── materials/page.tsx     # semesters list
│   ├── materials/[slug]/      # a semester's subjects
│   ├── assignments/ about/ team/ policy/ contact/
│   └── layout.tsx             # SiteNav + SiteFooter + FAB
├── admin/
│   ├── page.tsx               # /admin → dashboard or login
│   ├── login/                 # sign-in (outside the auth guard)
│   ├── (protected)/           # everything below requires login
│   │   ├── layout.tsx         # auth guard + AdminChrome
│   │   ├── dashboard/ semesters/ resources/ assignments/ team/ settings/
├── api/
│   ├── auth/route.ts          # login / logout
│   └── admin/…                # CRUD (session-protected)
components/
├── Icon.tsx                   # the whole icon set (public/icons equivalent)
├── SiteNav.tsx, SiteFooter.tsx, Cards.tsx
└── admin/                     # AdminChrome, Modal/Toast, useAdminData hook
lib/
├── types.ts                   # data model
├── defaults.ts                # seed data (edit here for first-run content)
├── store.ts                   # MongoDB ↔ JSON store
└── auth.ts                    # cookie session
scripts/seed.mjs               # optional Mongo seeding
```

---

## Admin panel

Go to `/admin` (or the **Admin** link in the footer). Sign in with the credentials from
`.env.local`.

| Page | You can |
|---|---|
| **Dashboard** | See counts and publishing status at a glance. |
| **Semesters** | Add a semester, set it **Live** or **Coming soon**, edit title/slug/year/term/description. |
| **Resources** | Add subject notes/PDFs to a semester, set code, type, link, status, order. |
| **Assignments** | Publish student work, credit the author, mark verified, set link. |
| **Team** | Edit co-founder, developer and contributor profiles — name, role, bio, initials or photo, links. |
| **Site settings** | Edit hero text, notice, contact details, and all policy blocks. |

Everything is clickable — cards are links, table rows have edit/delete buttons, the whole UI is
navigable with the mouse or keyboard.

---

## Everything to replace

Most content is editable from the admin panel. The defaults (used on first run before you change
anything) live in **`lib/defaults.ts`** and **`.env.local`**.

### 1. Credentials — `.env.local`
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `AUTH_SECRET` → set strong values.

### 2. Material links — Admin → Resources
Each subject's **Link** is `#` by default. Replace with the real clean URL
(Drive, etc.). Also update the **Code** (BIT101…) and description if needed.

### 3. Assignments — Admin → Assignments
Replace `[REPLACE: student name]` authors, titles, descriptions and links.

### 4. Team — Admin → Team
The co-founder, developer and contributor profiles are placeholders. Set name, role, bio,
initials (or a photo URL) and links (format: `Label | URL`, one per line).

### 5. Site text & policy — Admin → Site settings
Hero headline/accent/sub-text, notice banner, email, contribution form URL, college, location,
programme, and every policy block (content policy, terms, privacy, disclaimer).

### 6. Metadata — `app/layout.tsx`
Title, description, keywords and Open Graph values. Set `NEXT_PUBLIC_SITE_URL` in `.env.local`
and add an `og:image` if you have a share preview.

### 7. Add a new semester
Admin → **Semesters → New semester**, set status **Live**, then add its **Resources**. It appears
on the public site automatically.

### 8. Icons
All icons are inline SVGs in `components/Icon.tsx`. Add a new one to the `IconName` union and the
`paths` map, then use `<Icon name="…" />`. (A `public/icons/` folder is included if you prefer
image files.)

---

## Design notes

- **Theme:** dark grey with flat surfaces and simple divider lines.
- **Fixed nav** (top) and **fixed footer** (bottom) on every public page; `body` has bottom padding
  so content is never hidden behind the footer.
- **Fixed "Contribute" button** floating above the footer.
- **Pages, not sections** — each nav item is its own route (`/materials`, `/team`, …).
- **Typography:** Outfit (sans) + JetBrains Mono (codes/labels).
- **Responsive:** single column on phones, no horizontal overflow; admin sidebar collapses to a
  horizontal bar.
- **Accessibility:** skip link, focus rings, `aria-label`s, reduced-motion support.

---

## Notes & responsibility

- No ownership is claimed over third-party documents. Contact the email in Site settings for any
  correction or takedown.
- This site is student-run and **not affiliated with the college administration**.
