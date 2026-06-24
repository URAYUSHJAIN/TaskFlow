# 📱 TaskFlow — To-Do & Tracker

> *Your life, organized in one place. Placement data, coding profiles, tasks, applications, and everything in between — all living safely on your phone.*

A beautiful, **offline-first Progressive Web App (PWA)** for students, developers, and anyone juggling applications, interviews, and side projects. All your data stays on your device — nothing is sent to the cloud unless you choose to export it.

---

## ✨ Features

### 📅 **Today's Command Center**
Your daily mission control. See urgent tasks, completed streaks, and a fresh daily quote to keep you motivated.
- Quick glance at overdue tasks
- Completion streak tracker  
- Thought-for-the-day quotes from the Bhagavad Gita

### ✅ **Unified Tasks**
One place for everything: study goals, work, home, life.
- Priorities (High / Medium / Low)
- Categories (Study, Work, Home, Misc)
- Due dates and reminders
- Repeating tasks (daily, weekly, monthly)
- Notes field for context
- Check off as you go — or just admire what you *planned* to do today 😄

### 💼 **Application Tracker**
Track every job application journey.
- Company, role, date applied
- Status pipeline: Wishlist → Applied → Interview → Offer → Rejected
- Notes for each application
- Direct links to job postings

### 🔗 **Resource Links**
Organized collection of everything you're learning from.
- Links grouped by topic
- Quick notes for each resource
- One-tap access to your bookmarks

### 🔒 **Vault**
Secure, private storage for things you type often.
- Roll number, registration, emails, phone, portfolio links
- One-tap copy to clipboard
- Perfect for placement season data entry
- Stored locally only — never sent anywhere

### 👤 **Profile & Placement Data**
Your complete placement profile in one card.
- Personal: Full name, DOB, gender, nationality, category
- Contact: Email (official + personal), phone, addresses
- Education: Branch, CGPA, passing year, college details
- Sensitive fields (Aadhaar, PAN) are masked by default — tap "Reveal" to view
- Coding profiles: GitHub & LeetCode stats (auto-fetched)
- Portfolio: Link a published Google Sheet for your projects

### 📊 **Coding Profiles**
Live stats from GitHub & LeetCode (cached for 6 hours).
- LeetCode: Problems solved by difficulty, ranking, contest rating
- GitHub: Contributions, repositories, commits (via LeetCode API)
- Tap to refresh anytime

### 📤 **Backup & Export**
Full control over your data.
- Export everything as JSON (one-click)
- Import from a backup file to restore
- Move your data between devices safely

---

## 🎯 Why This Exists

College placement season is chaos. You're juggling:
- Multiple applications across companies
- Coding interview prep (LeetCode, GFG, etc.)
- Study goals (System Design, DSA, revisions)
- Daily tasks (laundry, calls home, groceries)
- Profile data you need to type into 50 different forms

**TaskFlow** keeps everything in your pocket. No cloud sync drama, no privacy concerns — your data lives only on your device.

---

## 🚀 **Install as PWA (Mobile)**

On your phone (Android/iOS):

1. Open this app in a mobile browser
2. Look for the install prompt at the top
3. Tap **"Install"** → Add to home screen
4. Launch like any app — no browser UI, pure app feeling
5. Use offline, get reminders, sync nothing

**It's just for fun, but honestly?** Having your entire placement tracker as a home screen app icon is *weirdly powerful*. 😎

---

## 📚 How It Works

```mermaid
flowchart TD
  A["📱 index.html<br/>(App Shell)"] --> B["💾 LocalStorage<br/>(Phone Only)"]
  A --> C["📋 manifest.json<br/>(PWA Metadata)"]
  A --> D["⚙️ sw.js<br/>(Service Worker)"]
  A --> E["🔗 api/leetcode.js<br/>(Vercel Function)"]
  D --> F["📴 Offline Mode"]
  D --> G["🔔 Reminders"]
  E --> H["📊 LeetCode Stats"]
  B --> I["6 Sections:<br/>Today • Tasks • Apply<br/>Links • Vault • Profile"]
  
  style A fill:#d4af6a,color:#1a1407
  style B fill:#7fb88a,color:#fff
  style D fill:#7fa3c8,color:#fff
```

---

## 📁 Project Structure

| File | Purpose |
|------|---------|
| **index.html** | Complete app shell, all 6 sections, styling, and local logic |
| **sw.js** | Service worker: offline cache, app install support, reminder notifications |
| **manifest.json** | PWA metadata: app name, icons, theme colors, display mode |
| **api/leetcode.js** | Vercel serverless function: fetches public LeetCode stats (CORS-safe) |

---

## 🎮 How to Use

### Quick Start
- Open in a browser → start adding tasks
- Tap the **`+`** button in any section to add items
- Tap any value on the Profile tab to copy to clipboard

### Mobile Install
- Open on phone → see install banner → tap **Install**
- Runs as a standalone app (no browser chrome)
- Works offline (cached data + reminders)

### Backup Your Data
- Go to **Profile** → scroll to **Settings & backup**
- Tap **"⬇ Export all data (JSON)"** → saves to Downloads
- To restore: tap **"⬆ Import from JSON"** → select your backup file

### Reminders
- Set reminders on tasks (At time / 10 min before / 1 hour before / Custom)
- On Android with app installed: notifications fire in the background
- On browser or iOS: reminders show in-app when you open the app

---

## 🏃 Run Locally

```bash
# Test with full features (including LeetCode stats)
vercel dev

# Open in browser
open http://localhost:3000
```

If you just open `index.html` directly, the app works fine — all sections load — but the LeetCode stats endpoint won't be available.

---

## 🚀 Deploy

Deploy to **Vercel** (no build step needed):

```bash
vercel
```

The `api/` folder is auto-detected and deployed as serverless functions.

---

## 💡 Storage Details

- **All data stored in browser's LocalStorage** — nothing goes to the server by default
- LeetCode stats are fetched on-demand and cached for 6 hours
- Google Sheet data (portfolio) is fetched when you link it
- **You own your data.** Export it anytime, delete anytime, move it anytime.

---

## 🎭 The Fun Bit

> **Remember:** The best to-do list is one you actually *use*. So check off 5 things, then close the app and go touch grass. TaskFlow will remember them. Your future self will thank you. 🌿

The best part of any to-do list app? **Finishing a task.** But the second-best part? Realizing you can close the app and live your life knowing it's all written down. Go live. The tasks will wait. 

---

## 🛠️ Tech Stack

- **HTML5 + CSS3 + Vanilla JS** — no frameworks, no build step
- **LocalStorage API** — client-side persistence
- **Service Workers** — offline support + installability
- **PWA Manifest** — home screen install
- **Vercel Serverless** — LeetCode stats proxy

---

## 📝 License

Use freely. Hack it. Break it. Make it yours.

---

**Made for students, developers, and anyone tired of forgetting things.** 🚀
