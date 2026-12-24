# Deepika T. portfolio
React, Vite, Tailwind and Framer Motion frontend; Express and Neon PostgreSQL backend. Needs Node 20+.

## Run locally
1. Create a Neon project and run `backend/db/schema.sql` in its SQL Editor.
2. `cd backend && cp .env.example .env` (add DATABASE_URL), `npm install && npm run dev`
3. In a second terminal: `cd frontend && cp .env.example .env && npm install && npm run dev`

## Add your files
- Resume: `frontend/public/resume.pdf`
- Screenshots: `frontend/public/projects/syncspace.png`, `connectsphere.png`, `queueless.png`
- Links, stacks, certificates: `frontend/src/data.js`

## Push to GitHub
Create an empty repository, then:
`git init && git add . && git commit -m "Portfolio" && git branch -M main && git remote add origin YOUR_REPO_URL && git push -u origin main`

## Deploy
1. Backend on Render: New Web Service, root `backend`, build `npm install`, start `npm start`. Set DATABASE_URL and CLIENT_ORIGIN.
2. Frontend on Vercel: import the repo, root `frontend`, preset Vite, set VITE_API_URL to the Render URL (no trailing slash).
3. Set CLIENT_ORIGIN on Render to the exact Vercel URL (no trailing slash), redeploy, and send a test message.

Free Render services sleep when idle, so the first message can be slow.
