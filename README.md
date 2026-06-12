# PS Technologies — Business Website

A premium, single-page React website for **PS Technologies** — _Innovative Adhesive Coated Product Solutions_.
Built with **Vite + React + Tailwind CSS + Framer Motion**.

## Sections
- **Hero** — brand statement, pillars (Tapes, Die-Cut, Shielding, Adhesives) & CTAs
- **Welcome / Our Commitment** — company message + 4 commitment cards
- **About / Company Overview** — full product portfolio + key strengths
- **Stats** — animated counters
- **Product Range** — 8 product categories
- **Industry Solutions** — interactive tabs: Automotive, Electronics & Electrical, Medical & Healthcare, Aerospace & Defence
- **Contact** — quote request form + contact details
- **Footer**

## Run it locally

You need **Node.js 18+** installed. Then, from this folder:

```bash
npm install
npm run dev
```

The site opens automatically at **http://localhost:5173**.

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

## Customize
- **Content:** `src/data/content.js` (all text, products, industries)
- **Colors / fonts:** `tailwind.config.js`
- **Contact details:** `src/components/Contact.jsx` and `src/components/Footer.jsx`
  (replace the placeholder email/phone with the real ones)

> The contact form is front-end only (shows a success state). To receive real
> submissions, connect it to an email service (e.g. Formspree, EmailJS) or your backend.

# PS-Technologies
