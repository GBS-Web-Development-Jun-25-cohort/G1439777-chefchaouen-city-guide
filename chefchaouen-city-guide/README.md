# Chaouen Guide: A City Guide to Chefchaouen, Morocco

A responsive, front-end-only city guide to **Chefchaouen**, the "Blue Pearl" of Morocco's Rif mountains.
It is built with **HTML, CSS and plain JavaScript (DOM manipulation only)**, with no frameworks, libraries or backend.

Module: CPU4104-20C Web Development (Level 4)

---

## How to run the project

There is nothing to install or build.

**Option 1: open the file directly**

1. Download or clone this repository.
2. Open `index.html` in Google Chrome, Firefox, Edge or Safari.

**Option 2: run a local server (recommended for Lighthouse testing)**

From inside the project folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in the browser.
In VS Code, the *Live Server* extension does the same job.

> Favourites are stored in the browser's `localStorage`, so they stay saved between pages and visits on the same browser.

---

## Pages

| Page | File | What it contains |
| --- | --- | --- |
| Home | `index.html` | Logo/title, navigation, hero banner, quick facts, 3 featured attractions, "explore by interest" links, footer |
| Attractions | `attractions.html` | All 9 attractions as cards, with search, category filters and a detail view |
| About the City | `about.html` | Introduction, why the city is blue, history timeline, getting there, visitor tips (show/hide), photo credits |
| My Places | `favourites.html` | The visitor's saved attractions, a live total and remove / remove-all buttons |
| Contact | `contact.html` | Enquiry form with JavaScript validation |

## Folder structure

```
chefchaouen-city-guide/
├── index.html
├── attractions.html
├── favourites.html
├── about.html
├── contact.html
├── css/
│   └── style.css        # one mobile-first stylesheet (mobile base + tablet/desktop media queries)
├── js/
│   ├── data.js          # the attraction data (array of objects)
│   ├── script.js        # all DOM interactivity
│   └── analytics.js     # simple privacy-friendly analytics (localStorage)
├── images/              # photos, resized and compressed to WebP for the web
├── media/
│   └── logo.svg         # original logo / favicon
├── evidence/            # Lighthouse accessibility audit: Problem1.png, Fix1.png, ...
└── README.md
```

## Features and where to find them

### JavaScript (DOM manipulation)

| Requirement | How it works | Code |
| --- | --- | --- |
| Add to favourites | Saves the id in `localStorage` and updates the button (`aria-pressed`) | `toggleFavourite()`, `addFavourite()` |
| Remove from favourites | On cards, in the detail dialog and on My Places | `removeFavourite()`, `setUpFavouritesPage()` |
| Live total of saved places | Every `.js-fav-count` element updates, including the nav badge | `updateFavouriteCount()` |
| Filter by category | Filter buttons are built from the `CATEGORIES` object; also works from links like `attractions.html?category=park` | `setUpAttractionsPage()` |
| Search by name or keyword | Live search as you type across name, summary, area and category | `applyFilters()` |
| Show / hide details | Native `<dialog>` detail view, plus an accordion of visitor tips | `openDetails()`, `setUpAccordion()` |
| Form validation | Inline messages, error summary with links to each field, character counter | `VALIDATION_RULES`, `setUpContactForm()` |
| Mobile menu | Animated toggle with `aria-expanded`; Escape closes it | `setUpNavigation()` |

Cards are created with `document.createElement()` from the data in `js/data.js`.
One `createCard()` function is reused on three pages, and one click listener per list handles all its buttons (event delegation).

### CSS

- **Mobile first:** base styles are for phones; `min-width` media queries at 40em, 56.25em and 64em add tablet and desktop layouts.
- **CSS Grid and Flexbox** for cards, facts, categories and the two-column sections.
- **Fluid type** with `clamp()` and **custom properties** for colours, spacing and type.
- **Selector variety:** element, class, ID, pseudo-classes (`:hover`, `:focus-visible`, `:focus-within`, `:last-child`, `:not()`), pseudo-elements (`::before`, `::after`, `::backdrop`) and attribute selectors (`[aria-current="page"]`, `[aria-pressed="true"]`, `[data-category="park"]`, `a[href^="http"]`).
- Hover and focus effects on every interactive element, and `prefers-reduced-motion` support.

### Accessibility

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dialog`, `fieldset`/`legend`, `dl`.
- Skip link, a visible focus ring, 44px touch targets and `aria-current` on the current page.
- Alternative text on every meaningful image; decorative images use `alt=""`.
- Screen-reader announcements through an `aria-live` region when favourites change.
- Form fields have labels, hints and errors linked with `aria-describedby` and `aria-invalid`.
- Audited with Chrome Lighthouse. See [`evidence/`](evidence/) for before-and-after screenshots.

### SEO and analytics

- A unique `<title>` and meta description on every page, one `<h1>` per page and a logical heading order.
- Open Graph and Twitter card tags. **After hosting the site** (for example on GitHub Pages), change each `og:image` to the full URL, e.g. `https://username.github.io/chefchaouen-city-guide/images/hero.webp`.
- Schema.org `TouristDestination` structured data on the home page.
- `js/analytics.js` counts page views and key events (favourites, searches, filters, form submits) in `localStorage`, with no external tracker.
  To see the report, open DevTools > Console and run `CityAnalytics.report()`.

## Accessibility audit (Lighthouse)

See [`evidence/accessibility-audit.md`](evidence/accessibility-audit.md) for the two issues found, the fixes and the before-and-after scores.

## Image credits

All photos are real photographs of Chefchaouen and the surrounding area from **Wikimedia Commons**.
They were resized and converted to WebP for faster loading. Each photographer and licence is listed on the
*About the City* page under "Photo credits" and in [`images/CREDITS.md`](images/CREDITS.md).

## Sources

- MDN Web Docs: HTML, CSS and JavaScript reference. <https://developer.mozilla.org/>
- W3C WAI: Web Content Accessibility Guidelines (WCAG). <https://www.w3.org/WAI/standards-guidelines/wcag/>
- Wikimedia Commons: photographs (see credits).
