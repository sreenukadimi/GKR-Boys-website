# GKR Boys — village site

A Next.js site for GKR Boys, built as a re-themed version of the reference
Softwarebois site (same sections: idol gallery, immersion gallery, group
photos, members, donate via UPI, contact) with a different visual identity
(deep aubergine/marigold "pandal at night" theme instead of the original's).

## Where to edit things

**Everything you need to change lives in two places:**

### 1. `data/site-data.ts` — all text and personal details
Open this one file to change:
- Group name, village name, tagline, phone numbers, email, Instagram link
- Google Maps link and UPI ID
- The idol gallery list (year, date, sponsor, Google Photos link)
- The immersion gallery list
- The members list (name + role)
- Donation cause tags
- The countdown target date

Every field has a comment explaining it. You don't need to touch any other
file to update content.

### 2. `public/images/` — all photos
Placeholder images are already in place so the site runs immediately.
Replace them with your real photos, **keeping the same filenames**, or
add new files and update the matching path in `data/site-data.ts`:

```
public/images/idols/2026.jpg      → idol photo for that year
public/images/idols/2025.jpg
public/images/idols/2024.jpg
public/images/gang/gang1.jpg      → group photos (add more, update Gang.tsx list in site-data.ts)
public/images/gang/gang2.jpg
public/images/gang/gang3.jpg
public/images/gang/gang4.jpg
public/images/members/placeholder.jpg  → member headshots (rename per member, e.g. ravi.jpg)
public/images/misc/qr-code.jpg    → your UPI QR code image
```

To add a new member photo: drop the file in `public/images/members/`,
then in `data/site-data.ts` add a new entry to the `members` array pointing
at it.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploying

Push this folder to a GitHub repo and import it on
[vercel.com](https://vercel.com) (free) — it will detect Next.js
automatically and give you a live URL. You can later attach your own
domain (e.g. gkrboys.in) from the Vercel dashboard.

## Project structure

```
app/            Next.js pages (layout.tsx, page.tsx, globals.css)
components/     One file per section (Hero, IdolGallery, Members, Donate, ...)
data/site-data.ts   ← the file you edit for text/content/links
public/images/  ← the folder you edit for photos
```
