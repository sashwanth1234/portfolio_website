# Sashwanth V R – Portfolio
React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally
1. `npm install`
2. Copy your resume PDF to `public/resume.pdf` (Download Resume button points here)
3. Copy `.env.example` to `.env` and add a free Web3Forms access key (https://web3forms.com, use sashwanthramresh890@gmail.com)
4. `npm run dev` (open http://localhost:5173), `npm run build` for production

## Deploy: GitHub
`git init && git add . && git commit -m "Portfolio" && git branch -M main`
`git remote add origin https://github.com/sashwanth1234/portfolio.git && git push -u origin main`

## Deploy: Vercel
Import the GitHub repo at vercel.com/new (framework: Vite, build `npm run build`, output `dist`).
Add env var `VITE_WEB3FORMS_KEY` under Settings > Environment Variables, then redeploy.
