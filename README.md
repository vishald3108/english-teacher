# 🎙️ English Speaking Practice

AI-powered English speaking practice app built with [Vapi](https://vapi.ai), deployable to Vercel in minutes.

---

## 📁 Project Structure

```
english-speaking-practice/
├── public/
│   └── index.html        ← Main app (no credentials inside)
├── api/
│   └── config.js         ← Vercel serverless function (serves env vars)
├── vercel.json           ← Routing config
├── package.json
├── .env.example          ← Template for local dev
├── .gitignore
└── README.md
```

---

## 🚀 Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create english-speaking-practice --public --push
```

### 2. Import in Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `english-speaking-practice` repo
4. Click **Deploy** (no build settings needed)

### 3. Add Environment Variables

In your Vercel project → **Settings → Environment Variables**, add:

| Variable Name       | Value                        |
|---------------------|------------------------------|
| `VAPI_API_KEY`      | Your Vapi Public API Key     |
| `VAPI_ASSISTANT_ID` | Your Vapi Assistant ID       |

> ✅ Set them for **Production**, **Preview**, and **Development** environments.

### 4. Redeploy

After adding env vars, go to **Deployments → ⋯ → Redeploy** to apply them.

---

## 💻 Local Development

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Copy env template
cp .env.example .env.local
# Fill in your real keys in .env.local

# 3. Run locally
vercel dev
# Opens at http://localhost:3000
```

---

## 🔑 Where to Get Your Keys

- **VAPI_API_KEY** → [Vapi Dashboard](https://dashboard.vapi.ai) → API Keys
- **VAPI_ASSISTANT_ID** → [Vapi Dashboard](https://dashboard.vapi.ai) → Assistants → your assistant → copy ID

---

## 🔒 Security Notes

- API keys are **never** in the frontend HTML — they live only in Vercel's encrypted environment.
- The `/api/config` route serves them at runtime to the browser.
- `.env.local` is git-ignored and never committed.
