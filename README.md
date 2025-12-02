# Course Helper AI – Vercel + Gemini (FREE TIER)

This version uses **Google Gemini API** instead of OpenAI, so you can run it online using
Gemini's free developer tier (sufficient for a student project).

- Frontend: static `index.html` + `style.css` + `script.js`
- Backend: serverless function at `/api/chat` using `@google/genai`
- Deploy target: **Vercel**

---

## 1. Project Structure

```text
.
├── api/
│   └── chat.js        # Serverless function (backend, Gemini API)
├── index.html         # Frontend UI
├── style.css          # Styling
├── script.js          # Frontend logic
├── package.json       # Dependencies & scripts
├── .env.example       # Template for local GEMINI_API_KEY
└── .gitignore
```

---

## 2. Get a FREE Gemini API key

1. Go to **Google AI Studio**: https://aistudio.google.com
2. Sign in with your Google account.
3. Create or select a project.
4. Click **Get API key** (usually in the left menu or top bar).
5. Create a new **Developer API key**.
6. Copy it (you will use it in Vercel and `.env`).

Gemini has a **free tier** suitable for small apps and prototypes. citeturn4search0turn4search7turn5search0

---

## 3. Deploy to Vercel

### Option A – Upload ZIP

1. Zip this folder (or use the zip provided).
2. Go to https://vercel.com → **Add New Project**.
3. Choose **"Import..." → "Upload"** and upload the zip.
4. Vercel detects a Node/Static project.

### Option B – GitHub

1. Create a new repo on GitHub.
2. Put these files in the repo and push.
3. In Vercel, **Import Project** from GitHub.

---

## 4. Set GEMINI_API_KEY on Vercel

1. In Vercel, open your project.
2. Go to **Settings → Environment Variables**.
3. Add:

   - **Name:** `GEMINI_API_KEY`
   - **Value:** your real Gemini API key
   - Environment: Production (and Preview if you want)

4. Save.
5. Trigger a new deployment (Redeploy from Deployments tab).

The serverless function reads `process.env.GEMINI_API_KEY` to talk to Gemini.

---

## 5. Run locally (optional)

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file next to `package.json`:

   ```env
   GEMINI_API_KEY=your_real_key_here
   ```

3. Install Vercel CLI (one-time):

   ```bash
   npm install -g vercel
   ```

4. Run dev server:

   ```bash
   vercel dev
   ```

   This will start at something like `http://localhost:3000`.

Open that URL and use the app.

---

## 6. How it works

- The frontend sends `messages` (chat history) to `/api/chat`.
- `/api/chat` calls **Gemini 2.5 Flash** (or another model) using `@google/genai`.
- A system prompt makes the agent behave as a **friendly course tutor**.
- The reply comes back as `{ reply: "..." }` and is shown in the chat UI.

You can adjust the behavior by editing the system prompt string in `api/chat.js`.
