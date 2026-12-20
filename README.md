# Sathish Kumar — Software Engineer Portfolio

A modern, dark-themed personal portfolio website built for **Sathish Kumar** targeting Software Engineer (SDE) and product-based company opportunities.

## Technologies Used

- **React 18** + **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm run dev
```

### 3. Build for Production

```bash
npm run build
```

## Adding Your Resume PDF

Place your original resume PDF in the `public/` directory with the exact filename:

```text
public/Sathish_Kumar_Resume.pdf
```

The **Download Resume** buttons in the Navbar and Hero section link directly to `/Sathish_Kumar_Resume.pdf`.

## Configuring the Contact Form

The contact form validates inputs client-side and submits via [Formspree](https://formspree.io/) when configured.

1. Create a `.env` file in the project root (see `.env.example`).
2. Set your Formspree endpoint:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

If `VITE_FORMSPREE_ENDPOINT` is not set, the form informs the visitor and directs them to `sk4319736@gmail.com`.

## Updating Project Links

In `src/data/portfolioData.js`, set `githubUrl` and `liveUrl` on each project in `PROJECTS` when your repository and live demo URLs are ready. In development mode, missing URLs display a clear placeholder; in production builds, unavailable buttons are hidden.

## Deployment

You can deploy the `dist/` output from `npm run build` to **Vercel**, **Netlify**, or **GitHub Pages**.
