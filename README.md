# Portfolio Site

A modern, animated, and fully responsive personal portfolio website built with [Next.js](https://nextjs.org/) and [React](https://reactjs.org/).

## 🚀 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library:** [React 18](https://reactjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Email Integration:** [EmailJS](https://www.emailjs.com/)

## ✨ Features

- **Hero Section:** Engaging introduction with smooth animations.
- **About Section:** Information about the developer.
- **Work Experience:** Timeline of professional experience.
- **Projects Showcase:** Display of recent and prominent projects.
- **Certifications:** Highlights of professional certifications.
- **Contact Form:** Functional contact form powered by EmailJS.
- **Responsive Design:** Optimized for all screen sizes.
- **Smooth Scrolling:** Enhanced navigation experience.

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 📂 Project Structure

```text
├── public/                 # Public static files (Next.js & Vercel SVGs)
├── src/
│   ├── app/                # Next.js App Router root (layout, page, global css)
│   ├── assets/             # Static assets
│   │   ├── badges/         # Certification badges (Coursera, Udemy, etc.)
│   │   ├── icons/          # SVG icons for tech stack and social links
│   │   ├── images/         # Project screenshots and profile pictures
│   │   └── memojis/        # Memoji avatars for UI elements
│   ├── components/         # Reusable UI components (Cards, TechIcons, etc.)
│   └── sections/           # Distinct page sections
│       ├── About.tsx
│       ├── Certifications.tsx
│       ├── Contact.tsx
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── Projects.tsx
│       ├── WorkExperience.tsx
│       └── ...
├── tailwind.config.ts      # Tailwind CSS configuration
└── next.config.mjs         # Next.js configuration
```

## 🌐 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
