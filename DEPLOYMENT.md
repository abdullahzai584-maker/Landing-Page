# 🚀 DEPLOYMENT GUIDE — OUR SERVICE

## 1️⃣ Vercel par Live Karna (Aapke PC se)

```bash
cd "C:\Users\user\Documents\Default Project\our-service"

# GitHub repo bana kar push karein (Vercel yahan se import karega):
git init
git add .
git commit -m "Our Service — Next.js showcase"
git remote add origin https://github.com/<your-username>/our-service.git
git push -u origin main
```

Phir:
1. https://vercel.com par jayein → **Add New → Project** → apni `our-service` repo import karein.
2. **Environment Variables** mein add karein: `MONGODB_URI` (apni MongoDB Atlas connection string).
3. **Deploy** dabayein. Next.js auto-detect ho jayega. ✅

### Alternative (CLI se):
```bash
npm i -g vercel
vercel login
vercel --prod
```

## 2️⃣ MongoDB Setup

1. https://www.mongodb.com/atlas par free cluster banayein.
2. **Database Access** → user banayein (username/password).
3. **Network Access** → `0.0.0.0/0` (ya apna IP) allow karein.
4. **Connect → Drivers → Node.js** → connection string copy karein.
5. `.env.local` banayein aur woh string `MONGODB_URI=` ke saath paste karein.

Project automatically:
- Database: `our_service_db`
- Collection: `inquiries` (contact form yahan save hoti hai via `/api/contact`)

## 3️⃣ Local Run (Preview)

```bash
npm run dev
# http://localhost:3000
```

## ✅ Final Stack
Next.js 16 • React 19 • TypeScript • Tailwind CSS v4 • Framer Motion • Lucide React • MongoDB
