# K. Mukesh Kumar — Portfolio

A clean, modern, responsive personal portfolio website built with **React + Vite + CSS**.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

### Build for production

```bash
npm run build
```

The production build will be output to the `dist/` folder.

### Lint

```bash
npm run lint
```

## 📁 Project Structure

```
src/
  components/       # Reusable UI components (ProjectCard, SkillCard, etc.)
  sections/         # Page sections (Hero, About, Skills, Projects, etc.)
  data/
    siteData.js     # All portfolio content — edit this file to update the site
  App.jsx           # Main app assembly
  App.css           # All styles
  index.css         # Global reset & base styles
  main.jsx          # App entry point
```

## ✏️ Editing Content

All text, links and project data live in **`src/data/siteData.js`**. Edit that single file to update your personal information, skills, projects, experience, internship, education and accomplishments.

## 📄 Resume

The **Download Resume** button in the Hero section is a placeholder. To enable it, add your resume PDF link to `resumeUrl` in `src/data/siteData.js`:

```js
export const siteInfo = {
  // ...
  resumeUrl: 'https://example.com/your-resume.pdf',
}
```

## 🛠️ Tech Stack

- React
- Vite
- CSS
- JavaScript