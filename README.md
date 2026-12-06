# Zuikutis – clickable pitch demo

A static website demo for **Ikimokyklinio ugdymo studija Ukmergėje – „Zuikutis“**
(a school-readiness studio for 4–6 year olds in Ukmergė). Plain HTML/CSS/JS, no build step,
ready for GitHub Pages. All site text is in Lithuanian.

| Page | What it shows |
| --- | --- |
| `index.html` | Landing page: about, activities, craft photos, events timeline, live group availability, FAQ, contacts |
| `vietos.html` | Free places per group for the current (2026–2027) and next (2027–2028) school year + registration form |
| `admin/` | Admin demo: overview, children & parent contacts, messaging (all / group / one family / unpaid), applications |

**Everything is mock data.** Children, parents, phone numbers and messages are invented.
Nothing is sent anywhere: registrations, status changes and "sent" messages are stored only in the
visitor's browser (`localStorage`). The studio's public phone number and Facebook link are real.

## Suggested pitch walkthrough (≈3 min)

1. **Landing page** – scroll through; point out the live "Ar dar yra vietų?" block.
2. **Laisvos vietos** → register a child into **Boružėlės** (the last free place, birth year 2021).
   The group is picked automatically from the birth date.
3. Follow the link to the **admin** (login is pre-filled – just click *Prisijungti*).
   The new application is highlighted under **Paraiškos** → click **Priimti**.
4. Go back to **Laisvos vietos** – Boružėlės now shows *Vietų nėra*, and the child appears in **Vaikai**.
5. **Apžvalga** → December birthdays → **Pasveikinti** opens a ready-made birthday message for that family.
6. **Vaikai** → filter *Alergijos* → open a child card (parents, pickup people, photo consent, payment).
7. **Žinutės** → choose a group → pick a template → send.

Use **Atstatyti demo** in the admin sidebar to reset everything before the next pitch.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening the files directly via `file://` also works, but browsers then block the self-hosted fonts.)

## Publish on GitHub Pages

Settings → Pages → *Deploy from a branch* → choose the branch and `/ (root)`.
GitHub Pages on a **private** repository requires a paid GitHub plan; otherwise make the repository public.

## Project layout

```
index.html, vietos.html, admin/index.html
assets/css/zuikutis.css   design system + public pages
assets/css/admin.css      admin layout
assets/js/sprite.js       original SVG illustrations (paper bunnies, ladybugs, carrots, sun…) and icons
assets/js/data.js         generated mock data – do not edit by hand
assets/js/store.js        shared logic: seats, applications, messages, Lithuanian plurals and dates
assets/js/site.js         public pages
assets/js/admin.js        admin views
assets/img/               craft photos from the studio's Facebook page, favicon
assets/fonts/             Baloo 2 + Nunito (SIL OFL), self-hosted with Lithuanian glyphs
tools/generate-data.mjs   regenerates data.js (seeded, deterministic): node tools/generate-data.mjs
```

## Design notes

- Colours come from the studio's own photos: the royal-blue cover, carrot orange, felt-leaf green,
  ladybug red, the paper sun's yellow and the kraft-paper table.
- The illustrations are original SVG drawings inspired by the studio's crafts and room decorations
  (paper-rosette bunnies, ladybugs on leaves, the crochet doily, the Zuikis mascot with the red bow tie).
- Orange "2026 10 28" date stamps echo the date stamps on the studio's photos.
- Photos of children were deliberately **not** used. Only craft photos (no people) are included.
  Any photos of children need parental consent before they go on a public site.
