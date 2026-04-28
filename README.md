# ✈️ Fly Alexa Travel Agency — Landing Page

A modern, fully responsive React landing page for **Fly Alexa Travel Agency** — built with React 18, Vite, and FontAwesome icons.

---

## 📁 Project Structure

```
fly-alexa/
├── index.html                    # HTML entry point (loads FA & Google Fonts)
├── vite.config.js                # Vite bundler config
├── package.json
└── src/
    ├── main.jsx                  # React root mount
    ├── App.jsx                   # Composes all sections
    ├── data/
    │   └── brandData.js          # All brand content & config (single source of truth)
    ├── styles/
    │   └── globals.css           # CSS variables, resets, utilities
    └── components/
        ├── Navbar.jsx            # Fixed top nav + mobile hamburger menu
        ├── Hero.jsx              # Full-screen hero with stats & floating card
        ├── About.jsx             # About section with image & values
        ├── Services.jsx          # 5 service cards with hover effects
        ├── Destinations.jsx      # 4 destination photo cards (dark bg)
        ├── WhyChooseUs.jsx       # 4 trust pillars
        ├── Testimonials.jsx      # 4 client testimonials (gradient bg)
        ├── Contact.jsx           # Contact info + working contact form
        ├── Footer.jsx            # 3-column footer with links
        └── WhatsAppButton.jsx    # Floating WhatsApp CTA button
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# 1. Navigate into the project
cd fly-alexa

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Design System

| Token         | Value       | Usage                         |
|---------------|-------------|-------------------------------|
| `--purple`    | `#581c87`   | Primary brand, nav, buttons   |
| `--gold`      | `#d4a017`   | Accents, CTAs, highlights     |
| `--purple-accent` | `#9333ea` | Hover states, gradients     |
| `--purple-light` | `#ede9fe` | Card backgrounds, tags      |
| `--text-dark` | `#1a0a2e`   | Headings                      |
| `--text-muted`| `#7c6b97`   | Body text                     |

**Fonts**: Playfair Display (headings) + DM Sans (body)

---

## ✏️ Customization

All brand content lives in **`src/data/brandData.js`** — update text, images, phone numbers, social links, services, destinations, and testimonials there without touching component files.

To change real destination images, swap the Unsplash URLs in `brandData.js → destinations[].image`.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour                                      |
|------------|------------------------------------------------|
| `> 900px`  | Full desktop layout, side-by-side grids        |
| `≤ 900px`  | Single column, hamburger nav, hidden hero image |
| `≤ 600px`  | Stacked form rows, smaller type scale          |

---

## 📦 Dependencies

| Package           | Purpose              |
|-------------------|----------------------|
| react 18          | UI framework         |
| react-dom 18      | DOM renderer         |
| vite 5            | Dev server & bundler |
| @vitejs/plugin-react | JSX transform    |
| Font Awesome 6.5  | Icons (via CDN)      |
| Google Fonts      | Typography (via CDN) |

> **No Tailwind CSS** is used — all styling is pure inline React styles + CSS variables for maximum portability and zero build complexity.
