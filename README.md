# Pranithaa Pradeep — Portfolio

A production-ready personal portfolio website built with React + Vite, Tailwind CSS, Framer Motion, and React Router.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3** — utility-first styling
- **React Router DOM** — client-side routing
- **Framer Motion** — animations
- **Lucide React** — icons

## Setup

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  App.jsx                 # Router + layout
  main.jsx
  index.css               # Tailwind + global styles
  components/
    Navbar.jsx            # Sticky nav with mobile hamburger
    Footer.jsx            # Footer with social links
  pages/
    Home.jsx              # Hero + stats
    About.jsx             # Bio, skills, education
    Projects.jsx          # Project cards
    Experience.jsx        # Work experience + achievements
    Certifications.jsx    # Certification cards
    Gallery.jsx           # Masonry photo gallery
    Contact.jsx           # Contact form + social links
public/
  resume.pdf              # Replace with your actual resume
  gallery/                # Add your gallery photos here
  projects/               # Add project screenshots here
```

## Customization

### Resume
Replace `public/resume.pdf` with your actual resume file.

### Gallery Photos
Add images to `public/gallery/` and update `src/pages/Gallery.jsx`:
```jsx
// Replace the placeholder div with:
<img src="/gallery/your-photo.jpg" alt="Description" className="w-full h-full object-cover" />
```

### About Photo
Add `public/about.jpg` and update `src/pages/About.jsx` — find the comment block inside the photo circle and replace with an `<img>` tag.

### Project Screenshots
Add images to `public/projects/` and update `src/pages/Projects.jsx`.

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. Install `gh-pages`: `npm install -D gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Add to `vite.config.js`: `base: '/repo-name/'`
4. Run: `npm run deploy`

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#0B0616` | Page background |
| `card` | `#18122B` | Card background |
| `lavender` | `#C4B5FD` | Accent light |
| `violet` | `#8B5CF6` | Primary accent |
| `pink` | `#EC4899` | Secondary accent |
| `foreground` | `#F8F7FF` | Body text |
