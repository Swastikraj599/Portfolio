# Swastik Raj — Portfolio

**Theme:** 20th Century Indo-British Royal × Modern AI

---

## 🚀 Quickstart (Local Dev)

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

---

## ✏️ Personalisation

1. **Edit `src/data.js`** — Update `personalInfo`, `skillCategories`, and `projects` with your real content.
2. **Add your portrait** — Drop your photo as `public/portrait.jpg` and set `portrait: '/portrait.jpg'` in `data.js`.
3. **Wire the contact form** — In `src/sections/Contact.jsx`, uncomment the Formspree fetch block and replace `YOUR_ID` with your [Formspree](https://formspree.io) form ID.

---

## ☁️ Deploy to Vercel — 3 Steps

**Step 1:** Push your code to a GitHub repository.
```bash
git init && git add . && git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Step 2:** Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository. Vercel auto-detects Vite — no config needed.

**Step 3:** Click **Deploy**. Your site is live at `https://your-repo.vercel.app`. Add a custom domain from the Vercel dashboard under **Project → Settings → Domains**.

---

## 📁 Project Structure

```
swastik-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← Drop your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Divider.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── hooks/
│   │   └── useInView.js
│   ├── data.js             ← ✦ Main content config
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🎨 Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (utility-first styling)
- **Framer Motion** (cinematic animations)
- **Google Fonts:** Playfair Display, Cormorant Garamond, Roboto Mono
