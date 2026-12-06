# Ittaryana — Premium Attars

**Ittaryana** is an editorial e-commerce storefront for handcrafted Indian luxury attars, showcasing a curated collection of traditional and modern fragrances with direct WhatsApp ordering.

Live website: [ittaryana.com](https://ittaryana.com)

---

## Overview

Built with vanilla HTML, CSS, and JavaScript, the storefront presents Ittaryana's signature attar collection in a responsive card layout with dual light/dark luxury themes, automatic system preference detection, and instant contact links for orders and inquiries.

---

## Features

- **Dynamic Product Catalog**: Renders 7 signature attar cards from a structured data list in `ittaryana/js/script.js` with pricing, MRP strikethrough, and `20% OFF` badges.
- **Light & Dark Luxury Themes**: Switches between *Warm Alabaster & Artisan Gold* (light) and *Deep Obsidian & Champagne Gold* (dark) via `#themeToggleBtn`, persisting preference in `localStorage` (`ittaryana_theme`) and swapping the brand emblem (`Logo-light.svg` / `Logo-dark.svg`).
- **Responsive Storefront Grid**: Adapts smoothly from a 4-column desktop grid down to 3, 2, and 1 column across tablet and mobile viewports.
- **Direct Ordering & Contact**: Includes a **DM to place Order** WhatsApp button alongside Instagram (`@ittaryana`), Email (`hello@ittaryana.com`), and WhatsApp (`+91 9457210400`) links.
- **Brand & Design Archive**: Preserves earlier storefront iterations, coming-soon pages, logo packages, and visual inspiration used throughout development.

---

## Product Collection

| Fragrance | Offer Price | MRP | Discount |
| :--- | :---: | :---: | :---: |
| **Rose Gulab Attar** | ₹120 | ₹150 | 20% OFF |
| **Chandan Sandal Attar** | ₹120 | ₹150 | 20% OFF |
| **Mogra Attar** | ₹120 | ₹150 | 20% OFF |
| **Mitti Attar** | ₹120 | ₹150 | 20% OFF |
| **White Oud** | ₹140 | ₹180 | 20% OFF |
| **Silky Oud** | ₹140 | ₹180 | 20% OFF |
| **Euro Sports** | ₹140 | ₹180 | 20% OFF |

---

## Repository Structure

```text
ITTARYANA/
├── ittaryana/                 # Current storefront website
│   ├── index.html             # Main storefront page
│   ├── css/style.css          # Editorial styling & light/dark theme variables
│   ├── js/script.js           # Product catalog rendering & theme toggle logic
│   ├── assets/                # Active SVG product, logo, and toggle assets
│   └── Ittaryana_assets/      # Packaged SVG asset copies (iconic pack, logos, toggle)
├── Ittaryana_assets/          # Extracted PNG product images & SVG brand assets
├── Ittaryana_assets.zip       # Compressed archive of brand and product assets
├── Ittaryana_old/             # Early prototype website (website.html, style.css, imgs/)
├── default(coming_soon)/      # Coming-soon landing page (index.html) & default_old.php
├── logo/                      # Final logo exports (PDF/PNG/ZIP) and Ittar.docx notes
├── inspo/                     # UI/UX and branding inspiration screenshots
└── README.md                  # Project documentation
```

---

## Local Preview

Since the active storefront (`ittaryana/`) uses static HTML, CSS, and JavaScript with no build step:

1. Clone the repository:
   ```bash
   git clone https://github.com/aditich-tech/Ittaryana.git
   cd Ittaryana
   ```
2. Open `ittaryana/index.html` directly in a browser, or serve the `ittaryana` folder with any static file server:
   ```bash
   npx serve ittaryana
   ```
   *(Or using Python: `python -m http.server 8000 --directory ittaryana`)*

---

## Contact

- **Instagram**: [@ittaryana](https://www.instagram.com/ittaryana?igsi=MXJvMnd3azVucmFmdg==)
- **Email**: [hello@ittaryana.com](mailto:hello@ittaryana.com)
- **WhatsApp**: [+91 9457210400](https://wa.me/919457210400)
