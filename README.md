# Santosh Dabbannavar — DevOps Engineer Portfolio

A responsive, dark premium portfolio built with React + Vite. It is designed for free deployment on Vercel.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- GitHub account (for deployment)
- Vercel account (free Hobby plan)

## 1. Add your profile photo
Place a professional portrait photo at:

`public/images/profile.jpg`

Recommended: JPG or WebP, portrait orientation, ideally 900 × 1100 px or larger. Keep the filename exactly `profile.jpg`. If you do not add it, the site displays an initials placeholder.

## 2. Add your resume PDF
Copy your latest resume PDF into the `public` folder and name it:

`Santosh-Dabbannavar-Resume.pdf`

The Download Resume links already point to this filename.

## 3. Update your personal links
Open `src/App.jsx` and edit the `PROFILE` object near the top:
- `email`
- `phone`
- `linkedin`
- `github`
- `resume`

The LinkedIn and GitHub links are starter URLs. Replace them with your exact profile URLs before publishing.

## 4. Run locally
Open a terminal in this project folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 5. Test production build
```bash
npm run build
npm run preview
```

Vite creates the production website in `dist/`.

## 6. Deploy to Vercel for free
1. Create a GitHub repository, for example `santosh-devops-portfolio`.
2. Push this project to the repository:
   ```bash
   git init
   git add .
   git commit -m "Build DevOps portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/santosh-devops-portfolio.git
   git push -u origin main
   ```
3. Sign in at https://vercel.com with GitHub.
4. Select **Add New → Project**, then import the repository.
5. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
6. Click **Deploy**. Vercel provides a public `*.vercel.app` URL.
7. Every push to the connected GitHub branch will trigger a new deployment.

No environment variables or backend services are required.

## Before sharing with recruiters
- [ ] Add your real profile photo at `public/images/profile.jpg`.
- [ ] Add the latest resume PDF at `public/Santosh-Dabbannavar-Resume.pdf`.
- [ ] Replace LinkedIn and GitHub starter URLs with your actual profiles.
- [ ] Verify phone number and email.
- [ ] Review all employment dates and job titles.
- [ ] The QyrusAI end date is set to **November 2026** based on the later employment update available in this conversation; verify this date before publishing.
- [ ] Only publish project details and diagrams that you are authorized to share. Do not expose credentials, account IDs, internal hostnames, private IPs or confidential company architecture.

## Project structure
```text
santosh-devops-portfolio/
├── public/
│   ├── images/
│   │   └── profile.jpg              # add your photo
│   └── Santosh-Dabbannavar-Resume.pdf # add your resume
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
