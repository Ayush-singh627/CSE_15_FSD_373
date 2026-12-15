# Ayush Kumar Singh — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Features

- **Single-page responsive layout** with sticky navigation, active-section highlighting, and accessible mobile menu.
- **Custom visual identity** using an `AKS` monogram, dark obsidian/midnight surfaces, electric purple & blue accents, and lightweight 3D perspective panels.
- **Centralized configuration** in `src/data/portfolioData.js` for personal info, skills, projects, education, and resume status.
- **Honest project & resume placeholders** so unlinked repositories, undeployed demos, or unattached resumes never appear as broken links.
- **Accessibility & reduced motion support** with semantic landmarks, keyboard navigation, visible focus states, and `prefers-reduced-motion` support.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Customizing Content

All portfolio content lives in `src/data/portfolioData.js`:

- **Project URLs & Verified Tech Tags**: Update `repoUrl`, `liveUrl`, `verifiedTech`, and `screenshot` inside `PROJECTS_DATA`.
- **Resume PDF**: Place your resume file at `public/resume.pdf`, then set `available: true` and `filePath: '/resume.pdf'` in `RESUME_CONFIG`.
- **LinkedIn**: Add your real profile URL to `PERSONAL_INFO.linkedinUrl` when available.

## Deploying to GitHub & Vercel

1. Initialize Git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/Ayush-singh627/<your-repo-name>.git
   git push -u origin main
   ```
2. Deploy on Vercel:
   - Sign in at [vercel.com](https://vercel.com) with GitHub.
   - Click **Add New Project** and import your portfolio repository.
   - Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
   - Click **Deploy**.
