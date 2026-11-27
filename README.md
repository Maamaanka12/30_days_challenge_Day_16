# STILLWOOD — Home Furniture Website

A static, responsive storefront for a fictional Copenhagen furniture workshop, built for **Day 16 of the 30-Day Coding Challenge**. The site presents eight made-to-order pieces with annotated line drawings, a filterable catalogue, and a working basket — all in plain HTML, CSS, and JavaScript with no build step and no dependencies.

## Features

- **Four complete pages** — Home, About, Furniture, and Shop
- **Product catalogue** with category filters and live text search
- **Persistent basket** saved in `localStorage`, with quantity controls, remove actions, and a running order summary
- **Eight original SVG "object study" drawings** included as part of the product data
- **Toast notifications** for basket actions and accessible form feedback
- **Responsive layout** with a collapsible mobile navigation menu (breakpoints at 1000px, 760px, and 620px)
- **Scroll-reveal animations** using `IntersectionObserver`, with a `prefers-reduced-motion` fallback
- **Accessibility details** throughout: skip link, `aria-current` navigation state, `aria-pressed` filters, `aria-live` status messages, and labelled controls
- **Locally hosted fonts** — the site works offline with no network requests

## Pages

| Page | What it contains |
| --- | --- |
| `index.html` | Hero, materials marquee, featured objects, "how we work" section, customer quote, newsletter form |
| `about.html` | Workshop story, values, timeline, visit CTA |
| `furniture.html` | Full catalogue with category filters and search |
| `shop.html` | Basket, quantity controls, order summary, checkout request form |

## Getting started

No installation or build tooling is required.

**Option 1 — open the file**

Open `index.html` in any modern browser. All paths are relative, so the pages, styles, scripts, and fonts load correctly.

**Option 2 — run a local server** (recommended; avoids browser restrictions on `localStorage` for `file://` URLs)

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit <http://localhost:8000>.

## Project structure

```
day 16/
├── index.html               # Home
├── about.html               # About the workshop
├── furniture.html           # Catalogue with filters and search
├── shop.html                # Basket and checkout
├── assets/
│   ├── css/
│   │   ├── style.css        # Design tokens, components, utilities, responsive rules
│   │   └── fonts.css        # Local @font-face declarations
│   ├── fonts/               # Four self-hosted WOFF2 font files
│   └── js/
│       ├── products.js      # Product data and SVG drawings
│       └── main.js          # Cart, catalogue, navigation, reveals, forms
├── day16 challenge.docx     # Original challenge brief
└── README.md
```

## How it works

- **`assets/js/products.js`** defines `window.STILLWOOD_PRODUCTS` — eight products, each with an `id`, `name`, `category`, `materials`, `dimensions`, `price`, `blurb`, and an inline SVG drawing.
- **`assets/js/main.js`** is a single IIFE. It reads that data and powers each page through `data-*` hooks (`data-featured-grid`, `data-catalog-grid`, `data-cart-list`, `data-newsletter`, `data-checkout`, and so on). Startup is centralised in one `init()` call at the bottom of the file.
- **The basket** is stored under the `stillwood-cart` key in `localStorage` as `{ productId: quantity }`. All count badges, rows, and totals are re-rendered from that state.
- **The forms are front-end demos only**: they validate input and show a status message, but no data is sent anywhere and no order is actually placed.
- **`assets/css/style.css`** starts with design tokens (colours, type stacks, spacing, radii, easing) in `:root`, followed by component groups and a small set of utilities: `.mt-sm` … `.mt-3xl`, `.mb-sm`, `.mb-md`, `.center`, `.text-muted`.

## Customising

| To change… | Edit… |
| --- | --- |
| A product's details or drawing | `assets/js/products.js` |
| Which products appear on the home page | the `ids` array in `renderFeatured()` in `assets/js/main.js` |
| Filter categories | the buttons in `furniture.html` and the `category` values in `products.js` |
| Colour palette, type, or spacing tokens | the `:root` block at the top of `assets/css/style.css` |
| Fonts | `assets/css/fonts.css` and the files in `assets/fonts/` |

When adding a product with a new category, add a matching `data-filter` button in `furniture.html` so it can be selected.

## Fonts

Bricolage Grotesque, Instrument Sans, and DM Mono are self-hosted in `assets/fonts/` (Latin subsets from Google Fonts, licensed under the SIL Open Font License). No external font requests are made.

## Challenge context

Created for Day 16 of the 30-Day Coding Challenge: *"Build a Home Furniture Website including home, about, furniture and shop pages using HTML, CSS, and JavaScript, with a clean, attractive, and well-organized design."*
