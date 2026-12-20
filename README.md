# CodeCraft — Interactive Coding Education Platform

A mobile-first, full-stack interactive coding education platform built with **React**, **Vite**, **Monaco Editor**, **Modern CSS**, **Supabase**, and **Piston API**.

## Features
- Modern responsive homepage & mobile navigation drawer
- Student registration, login & protected dashboard (Supabase Auth)
- 7 structured programming courses: **Python, C, C++, Java, HTML, CSS, JavaScript**
- Interactive **Monaco Editor** with a **Mobile Quick-Insert Symbol Bar** for Android typing
- Real code execution:
  - HTML / CSS / JavaScript run in a **sandboxed live iframe**
  - Python / C / C++ / Java execute remotely via the **Piston API**
- Interactive lesson quizzes with instant feedback & XP rewards
- Practical coding challenges with automatic stdout verification
- Gamification: XP points, levels, daily streaks, achievements & completion history
- Works right away in **Demo/Local mode** if `.env.local` is not yet configured; switches seamlessly to **Supabase** once keys are added

## How to Run on Android (Recommended Cloud Workflow)
1. **StackBlitz** (easiest): Go to `https://stackblitz.com` in Chrome -> upload/import this folder (or push it to a GitHub repo and open it in StackBlitz). It installs dependencies and gives you a live mobile preview automatically.
2. **GitHub Codespaces**: Push this project to GitHub, open the repo in Chrome, tap **Code -> Codespaces -> Create codespace on main**, then run:
   ```bash
   npm install
   npm run dev
   ```
3. **Termux (Local on Android)**:
   ```bash
   pkg install nodejs git
   cd codecraft-platform
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` in Chrome.

## Connect Supabase (Auth & Database)
1. Create a free project at `https://supabase.com`.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Copy your **Project URL** and **Anon Key** from **Project Settings -> API**.
4. Create `.env.local` using `.env.example` and paste your keys.
5. Restart the dev server.

## Deploy Live (Free)
Push the repo to GitHub and import it into **Vercel** or **Netlify**. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Environment Variables, then click **Deploy**.
