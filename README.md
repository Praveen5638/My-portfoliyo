# Praveen Singh - Personal Portfolio

A premium, stunning developer portfolio designed to showcase projects, skills, and experiences. Built with modern web aesthetics, optimized for speed, and structured to be recruiter and HR-friendly.

🌐 **Live Preview:** [http://localhost:8000](http://localhost:8000) (Local Server)

---

## ✨ Features

### 1. 🎨 Premium Web Aesthetics & Theme
- **Space-Black Dark Theme:** Deep, modern background color scheme (`#05070f`).
- **Ambient Glow Orbs:** Dynamic, blurry radial gradient blobs drifting in the background, creating a high-end visual depth of field.
- **Frosted Glass Cards:** Glassmorphism panels for skills, projects, and contact info using CSS `backdrop-filter: blur(16px)` and translucent borders.

### 2. ⚡ Performance & Interaction
- **LERP Custom Cursor:** Buttery-smooth custom cursor utilizing Linear Interpolation (LERP) lagging tracking. Morphs and scales seamlessly on hoverable links and cards.
- **IntersectionObserver Reveals:** Optimized scroll reveals running off the main thread, eliminating scroll jank and ensuring fluid 60fps page transitions.
- **Scroll Indicators:** Progress indicator bar fixed at the top of the screen and a pulsing mouse scrolling indicator in the Hero section.

### 3. 🎯 Recruiter & HR-Friendly Layout
- **Navbar Resume shortcut:** Fixed glowing button allowing immediate PDF CV download from any section.
- **Hero Contact socials:** Direct email, LinkedIn, and GitHub links positioned directly under the hero introduction.
- **Structured Tech Tags:** Clear badges on projects (e.g., Next.js, Supabase, Firebase) to help recruiters instantly verify skills.
- **Actionable timeline:** Work achievements structured as clean bullet points rather than paragraphs.

---

## 🛠️ Tech Stack

- **Core:** HTML5, CSS3 (Vanilla), JavaScript (ES6)
- **Typography:** Google Fonts (*Inter*, *Outfit*)
- **Icons:** FontAwesome v6 (Solid, Brands)
- **Math/Effects:** LERP cursor, IntersectionObserver

---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Praveen5638/My-portfoliyo.git
   cd My-portfoliyo
   ```

2. **Run a local server:**
   You can serve the files using any lightweight static server:
   - Using Python (Recommended):
     ```bash
     python -m http.server 8000
     ```
   - Using Node (npx live-server):
     ```bash
     npx live-server
     ```

3. **Open the browser:**
   Go to [http://localhost:8000](http://localhost:8000) to view the live site.
