# 📋 Step-by-Step Setup Guide

## Folder Structure (what you'll have)
```
YOUR_ROLL_NUMBER/                ← GitHub Repo Name
├── auth.js                      ← Run once to register & get token
├── .gitignore
├── Notification_System_Design.md
├── logging_middleware/
│   └── logger.js
└── notification_app_be/
    └── priority_inbox.js
```

---

## STEP 1 — Open VS Code and create your project folder

1. Open **VS Code**
2. Press `Ctrl + ~` to open Terminal
3. Run:
```bash
mkdir YOUR_ROLL_NUMBER
cd YOUR_ROLL_NUMBER
```

---

## STEP 2 — Copy all the files into this folder

Copy these files into the folder:
- `auth.js`
- `.gitignore`
- `Notification_System_Design.md`
- `logging_middleware/logger.js`
- `notification_app_be/priority_inbox.js`

---

## STEP 3 — Edit auth.js with your details

Open `auth.js` and fill in:
```js
const YOUR_EMAIL = "your@college.edu";         // your college email
const YOUR_NAME = "Your Full Name";
const YOUR_MOBILE = "9999999999";              // your mobile number
const YOUR_GITHUB_USERNAME = "your-github";   // your github username
const YOUR_ROLL_NO = "your-roll-number";      // e.g. 21BEC001
const ACCESS_CODE = "QkbpxH";                 // already filled
```

---

## STEP 4 — Register (Run ONCE only)

```bash
node auth.js
```

You will see a response like:
```json
{
  "clientID": "d9cbb699-xxxx-xxxx-xxxx-8b1befa816da",
  "clientSecret": "tVJaaaRBSeXcRXeM"
}
```

⚠️ **SAVE these values somewhere safe — you cannot get them again!**

---

## STEP 5 — Paste clientID and clientSecret into auth.js

In `auth.js`, fill:
```js
const CLIENT_ID = "paste-your-client-id-here";
const CLIENT_SECRET = "paste-your-client-secret-here";
```

---

## STEP 6 — Get your Access Token

```bash
node auth.js gettoken
```

You will see a long `access_token` string. **Copy it.**

---

## STEP 7 — Paste token into both files

Open `notification_app_be/priority_inbox.js` and replace:
```js
const ACCESS_TOKEN = "PASTE_YOUR_ACCESS_TOKEN_HERE";
// with your actual token
const ACCESS_TOKEN = "eyJhbGci...your-token...";
```

Do the same in `logging_middleware/logger.js`.

---

## STEP 8 — Run the Priority Inbox

```bash
node notification_app_be/priority_inbox.js
```

You should see output like:
```
📬  Campus Notifications — Priority Inbox (Top 10)

Fetching notifications from server...
Total notifications received: 10

─── Top 10 Priority Notifications ───────────────────────

#01  🏢 [Placement]  CSX Corporation hiring          🕐 2026-04-22 17:51:18
#02  🏢 [Placement]  Advanced Micro Devices hiring    🕐 2026-04-22 17:49:42
#03  📊 [Result]     mid-sem                          🕐 2026-04-22 17:51:30
...
```

---

## STEP 9 — Take Screenshots

- Press `Ctrl + Shift + S` or use Snipping Tool
- Take a screenshot of the terminal output
- Save it as `screenshot_stage1.png`

---

## STEP 10 — Push to GitHub

```bash
git init
git add .
git commit -m "Stage 1: Initial setup and priority inbox implementation"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_ROLL_NUMBER.git
git push -u origin main
```

Then add your screenshot:
```bash
git add screenshot_stage1.png
git commit -m "Stage 1: Add output screenshot"
git push
```

---

## ✅ Checklist Before Submitting

- [ ] Registered and saved clientID + clientSecret
- [ ] Got access token
- [ ] `priority_inbox.js` runs and shows top 10 notifications
- [ ] Screenshot taken and pushed to GitHub
- [ ] `Notification_System_Design.md` is in repo root
- [ ] Multiple commits (not just one big commit at the end)
- [ ] Your name/Affordmed is NOT in repo name or README
