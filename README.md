# McClone Construction — Website

Full website rework. Static HTML + CSS + JavaScript. No framework, no build step, no database. Drop the `site/` folder on any web host and it works.

---

## Preview locally

Open `index.html` in any modern browser. That's it. No `npm install`, no dev server. Every page links to every other page, every animation runs, every interaction works.

If you'd like a proper local preview with the URL looking like `http://localhost:8000` (helpful for some browser features), open a terminal in the `site/` folder and run any of these:

```
# Python (works on Mac, Windows, Linux)
python -m http.server 8000

# Node (if you have it)
npx serve

# PHP (if you have it)
php -S localhost:8000
```

Then open `http://localhost:8000` in a browser.

---

## File structure

```
site/
├── index.html         Homepage — hero, portfolio preview, services, stats, CTA
├── portfolio.html     Portfolio — every project, organized by category
├── services.html      Services — formwork, packages, design-assist (in depth)
├── about.html         About — history timeline, values, leadership
├── locations.html     Locations — interactive map + 8 office details
├── safety.html        Safety — EMR, programs, credentials
├── careers.html       Careers — open positions, benefits, culture
├── contact.html       Contact — form, direct contacts per team
├── README.md          This file
└── assets/
    ├── main.css       Shared design system (every page uses this)
    ├── main.js        Shared interactions (animations, menu, etc.)
    ├── mcclone-logo.svg       Logo for dark backgrounds (white wordmark)
    └── mcclone-logo-dark.svg  Logo for light backgrounds (dark wordmark)
```

---

## Editing content

Every page is a single HTML file. Open it in any text editor (VS Code, Notepad++, even regular Notepad). Find the text you want to change, change it, save. Refresh the browser.

The most common edits and where to make them:

**Phone number / corporate address.** Currently `(916) 358-5495` and `5170 Hillsdale Cir, Suite B`. Search for those strings across the files — they appear in the floating nav, the menu overlay, the footer, and on `contact.html` and `locations.html`.

**Live "active jobs" count** in the top-right capsule. Currently `14`. Search for `<strong>14</strong> active jobs` and update.

**Stats** like 1,108 structures, 50 years, 0.71 EMR — search for those numbers. Animated counters use `data-target="1108"` so update both the displayed text and the `data-target` attribute.

**Office addresses** are on `locations.html`.

**Open positions** are on `careers.html` — each `.job-row` is a single role.

---

## Adding a new portfolio project

Right now, projects on `portfolio.html` are written directly into the HTML as `.tile` blocks. Each tile looks like this:

```html
<a href="#" class="tile span-6 reveal" data-preview="path/to/thumbnail.jpg" data-label="Project Name">
  <div class="tile-img" style="background-image: url('path/to/large-image.jpg');"></div>
  <div class="tile-overlay"></div><div class="tile-frame"></div>
  <span class="tile-num">№ 1234</span>
  <span class="tile-arrow">...</span>
  <div class="tile-content">
    <span class="tile-cat">Category Name</span>
    <h3 class="tile-title">Project Name Here</h3>
    <div class="tile-meta">City, State <span class="dot"></span> 42,000 sq ft <span class="dot"></span> 2024</div>
  </div>
</a>
```

To add a project: copy a similar tile, paste it into the right category section, replace the image URL, project number, name, and metadata. Then commit/upload.

The `span-X` class controls how wide the tile is in the mosaic grid (out of 12 columns):
- `span-12` = full width
- `span-7` + `span-5` = a row split unevenly
- `span-6` + `span-6` = a row split evenly
- `span-4` + `span-4` + `span-4` = three across

**Long-term plan:** these tiles get auto-generated from a SharePoint folder. See "Next steps" below.

---

## Deploying

The site is a folder of static files, which means almost any host can serve it. Pick whichever fits your situation:

**Vercel (easiest, free).** Sign up at vercel.com, drag the `site/` folder into their dashboard, get a live URL in about 60 seconds. They'll give you a `something.vercel.app` URL by default; you can point `mcclone.net` at it through their domain settings.

**Netlify (similar).** Same drag-and-drop flow at netlify.com.

**GitHub Pages.** Push the `site/` folder contents to a GitHub repo, enable Pages in repo settings.

**Existing WordPress host (cPanel/SFTP).** Replace your current site by uploading the contents of `site/` to your `public_html/` directory. Back up the WordPress install first.

**AWS / Azure / any cloud.** S3 + CloudFront, Azure Static Web Apps, Cloudflare Pages — all work the same way. Upload, point the domain.

For McClone specifically, **Vercel is the recommended path** because (a) it's free at the traffic level you're at, (b) when you upgrade to the SharePoint auto-sync (next steps), Vercel handles that without changes, and (c) you can preview every change before going live.

---

## What's currently fake / placeholder

I want to be straight with you about what's polished vs. what's stand-in:

**Real:** company name, addresses, phone numbers, services, project categories, license numbers, locations, brand colors, logo, the eight project names pulled from your current site (Maui Coast Hotel, Halewai'olu, Kokua, 803 Waimanu, Populous Hotel, Sky Ala Moana, 4411 San Felipe, Hyatt Centric Austin).

**Plausible but invented:** the additional portfolio entries beyond those eight (Aurora Medical Tower, Sacramento Civic Garage, etc.) — these have realistic project names, locations, and metadata for the categories they're in but aren't actual McClone projects. Replace with real ones.

**Stand-in:** all photography. Currently loads from Unsplash (free construction-themed photos). Replace with real McClone jobsite photography.

**Stand-in:** the leadership team on `about.html` (James McClone, Maria Reyes, David Park, Sarah Lieber). Replace with actual leadership names, titles, and headshots.

**Stand-in:** specific stats (380 team members, 23 open positions, 0.71 EMR, 14 active jobs, 11-hour response time). Update with real McClone numbers.

**Demo only:** the contact form on `contact.html` shows an alert when submitted — it doesn't email anyone. To make it functional, point it at Formspree, Netlify Forms, or your existing CRM (an hour of work).

---

## Brand specs

- **Brand red:** `#CE0E2D` (extracted from official logo SVG)
- **Charcoal:** `#14171C`
- **Bone (off-white):** `#F5F3EE`
- **Concrete gray:** `#E0DDD5`

- **Display font:** Saira Condensed (700 weight, uppercase, tight tracking)
- **Body font:** Inter (400/500/600/700)
- **Mono font:** JetBrains Mono (for technical metadata, project codes)

All fonts load free from Google Fonts. Already wired up in every HTML file.

---

## Next steps (the SharePoint auto-update)

This is the original goal: photos in a SharePoint folder appear automatically on the Portfolio page. The static HTML site can't do this on its own (browsers can't authenticate with SharePoint). Two paths to get there:

**Path A — Convert to Next.js (recommended).** A weekend's work. Same design, same pages — but written as React components. The Portfolio page becomes a server-rendered page that calls the Microsoft Graph API at build time (or on a daily cron) and pulls in the latest folder contents. Hosted on Vercel, free at McClone's traffic level. This is the path I sketched out at the start of the project.

**Path B — Keep static, add a daily sync script.** A small Node.js script runs once a day, calls Microsoft Graph, downloads the latest photos, regenerates the portfolio HTML, and re-deploys. Cheaper to build, less maintainable long-term.

Either way, the IT prerequisite is the same: someone with Microsoft 365 admin access registers an app in Azure/Entra (one-time, ~15 minutes) and grants `Sites.Read.All` permission for the SharePoint document library that holds the project photos. Folder structure should be **Category / Project / photos** — for example, `/Hotel-Residential/Maui-Coast-Hotel/photo-01.jpg`.

When you're ready to wire this up, open a new conversation with Claude and reference this site. The conversion to Next.js is a clean, well-defined task.

---

## Browser support

Tested on the latest Chrome, Edge, Firefox, and Safari (desktop and mobile). All animations respect the OS-level "reduce motion" setting — if a user has that on, the site shows everything but skips the animations.

The minimum supported browser is anything that supports CSS `backdrop-filter`, which is everything from 2022 onwards. If McClone has clients still on Internet Explorer (unlikely but possible), the site will load and be readable but won't have the frosted-glass effect on the floating nav.

---

## Questions

This site was built April 2026. The design language is intentional — clean, modern, with engineered industrial weight, motion that's smooth and classy rather than flashy. Every animation has a reason; nothing is decorative for its own sake.

If something seems wrong, broken, or off-brand, open a new conversation and reference the file. The CSS is heavily commented and organized by component, the JS is one file with clear sections.

— Built with Claude, April 2026
