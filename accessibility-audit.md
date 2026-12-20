# Accessibility audit: Google Chrome Lighthouse

**Tool:** Lighthouse 12 (Accessibility category), run on the site served locally (`python -m http.server`).
The full HTML reports are in [`lighthouse-reports/`](lighthouse-reports/). Open them in Chrome to explore them.

| Page | Score before | Score after |
| --- | --- | --- |
| Home (`index.html`) | 95 | 100 |
| Attractions (`attractions.html`) | 94 | 100 |
| My Places, About, Contact | 100 | 100 |

---

## Problem 1: Text colour contrast on category badges

**Screenshots:** `Problem1.png` (before) and `Fix1.png` (after).

**What Lighthouse found:** "Background and foreground colors do not have a sufficient contrast ratio."
The category badges on the attraction cards (Culture, Landmarks, Parks & nature, ...) used the bright
brand colours of the city with small white text. WCAG 2.2 success criterion 1.4.3 (level AA) needs at least
**4.5 : 1** for normal-sized text, and several badges were far below that:

| Badge | Before | Ratio | After | Ratio |
| --- | --- | --- | --- | --- |
| Landmarks | `#4a8fd6` | 3.39 : 1 ✗ | `#1b4f8c` | 8.26 : 1 ✓ |
| Museums | `#8e6bbf` | 4.20 : 1 ✗ | `#6a4a9c` | 6.84 : 1 ✓ |
| Parks & nature | `#4caf7a` | 2.72 : 1 ✗ | `#2e7048` | 5.95 : 1 ✓ |
| Culture | `#e08a3c` | 2.67 : 1 ✗ | `#9a4a10` | 6.25 : 1 ✓ |
| Food | `#d9534f` | 3.96 : 1 ✗ | `#b3261e` | 6.54 : 1 ✓ |
| Shopping | `#3ab0b8` | 2.60 : 1 ✗ | `#0f6b73` | 6.23 : 1 ✓ |

**Fix:** I kept the same colour families (so each category is still easy to recognise) but used darker
shades in `css/style.css` (section 8, `.badge[data-category="..."]`). Every badge now passes AA.

**Why it matters:** visitors with low vision, colour blindness, or reading a phone outside in bright
Moroccan sunshine can now read the category labels.

---

## Problem 2: Heading levels skipped on the Attractions page

**Screenshots:** `Problem2.png` (before) and `Fix2.png` (after).

**What Lighthouse found:** "Heading elements are not in a sequentially-descending order."
The page went straight from the `<h1>` ("Attractions") to the `<h3>` titles on each card, with no `<h2>`
in between.

**Fix:** I added an `<h2>` ("Results") above the result count in `attractions.html`, and linked the section to
it with `aria-labelledby="results-title"`. The outline is now h1 → h2 → h3.

**Why it matters:** screen-reader users often jump between headings to understand and navigate a page.
A skipped level suggests that content is missing and makes the structure harder to follow (WCAG 1.3.1 Info
and Relationships).

---

## Other accessibility features (already passing)

- Skip-to-content link, visible yellow focus ring, `aria-current="page"` in the navigation.
- Mobile menu button with `aria-expanded` / `aria-controls`, which can be closed with Escape.
- Filter buttons use `aria-pressed`; the result count and favourite changes are announced with `aria-live`.
- Detail view uses the native `<dialog>` element (keeps focus inside it, closes with Escape, returns focus).
- Contact form: every field has a `<label>`; errors are linked with `aria-describedby` and `aria-invalid`, and an
  error summary links to each problem field.
- `prefers-reduced-motion` turns off animations for people who ask their device for less motion.

## Final Lighthouse scores (all pages)

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 97 | 100 | 100 | 100 |
| Attractions | 100 | 100 | 100 | 100 |
| My Places | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |
