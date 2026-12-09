# Site rules for the AI editor

This is a plain HTML website (no build step). Every page is a folder with an `index.html`, e.g. `/contact/` is `contact/index.html`.

- Shared styles are in `css/style.css`; reuse its classes (`section`, `container`, `card`, `grid`, `button`, `hero`, `soft`) and colour variables before adding new CSS.
- The header and footer are repeated in every page. When the owner changes the menu, the footer or contact details, update **every** page.
- Links between pages are absolute paths (`/contact/`), never full URLs to this site.
- A new page = a new folder with `index.html`, copied from an existing page so it keeps the header and footer, plus a link to it in the menu or on a related page.
- Images go in `images/`. Do not link images, fonts or scripts from other websites.
- No trackers, analytics, cookies, embedded maps or videos: the site is in the EU and has no consent banner.
- Keep the page language as it is (`<html lang="…">`). Write new text in the same language as the page.
