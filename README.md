# Tango en la Terraza

The website at www.tangoenlaterraza.com. Every change pushed to `main` is published automatically by GitHub.

## Where things are

| To change | Edit |
| --- | --- |
| An artist's bio, role, photo or videos | `src/content/artists/` (one file each: English first, Spanish after `<!-- ESPAÑOL -->`) |
| Team bios | `src/content/team/` |
| Concerts: line-ups, dates, Vimeo numbers | `src/_data/concerts.json` |
| In-person events: pricing note, schedule, venue | `src/_data/events.js` |
| Menus, headings and home page text | `src/_data/t.js` |
| Email, donation and social links | `src/_data/site.json` |
| Home page slider photos and order | `src/_data/slides.json` (photos in `src/assets/img/covers/`) |
| Testimonials, press | `src/_data/testimonials.json`, `src/_data/press.json` |
| Colors, fonts, spacing (whole site) | `src/assets/site.css` |
| Old Wix addresses and where they lead now | `src/_data/redirects.json` |

Text in `t.js` and `events.js` appears twice, under `en` and `es`. Change both.

## Preview on your computer

    npm install     (first time only)
    npm start

Then open http://localhost:8080.

## Notes

- Photos: save as `.webp`, no wider than about 1600 pixels, in `src/assets/img/`.
- Concert videos play from Vimeo; trailers and the event video are in `src/assets/video/`.
- `wix-backup/` holds the original photos, videos and text from the Wix site. It stays on this computer only and is not uploaded to GitHub, so keep a second copy somewhere safe.
