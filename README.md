# TaleStudy
### SDA Youth Devotional Platform
**Built by Finley Nyabuga — Tales Online IT Organization**

---

## Project Structure

```
talestudy/
├── index.html              ← Homepage
├── css/
│   └── style.css           ← All styles (warm editorial theme)
├── js/
│   └── app.js              ← Firebase init + shared utilities
├── pages/
│   ├── study.html          ← Daily Study + Comments
│   ├── bible.html          ← Bible Passages (filterable by topic)
│   ├── reviews.html        ← Book Reviews + Community Recs
│   ├── requests.html       ← Prayer Wall
│   ├── about.html          ← Developer profile (Finley Nyabuga)
│   └── admin.html          ← Admin Portal (login required)
├── firebase-seed.json      ← Sample data — upload to Firebase
├── firebase-rules.json     ← Security rules — paste into Firebase Console
└── README.md
```

---

## Firebase Setup (Step by Step)

### 1. Upload the Seed Data
1. Go to [Firebase Console](https://console.firebase.google.com/) → your `up-stok` project
2. Open **Realtime Database** → click the three-dot menu → **Import JSON**
3. Upload `firebase-seed.json`
4. This creates: `dailyVerse`, `quotes`, `studies`, `passages`, `reviews`, `prayerRequests`

### 2. Apply Security Rules
1. In **Realtime Database** → click **Rules** tab
2. Delete everything in the editor
3. Copy the entire contents of `firebase-rules.json` and paste it in
4. Click **Publish**

**What the rules do:**
- ✅ Anyone can **read** all data (public devotional site)
- ✅ Anyone can **write** comments, prayer requests, and book recommendations (no login needed)
- 🔒 Only **signed-in admins** can create/delete studies, verses, quotes, passages, reviews
- 🛡️ All public writes have **length validation** to prevent spam/abuse
- 🚫 Users **cannot delete** their own comments or requests (only admin can)

### 3. Create Your Admin Account
1. Open `pages/admin.html` in your browser
2. Enter your admin email and a strong password (6+ chars)
3. Click **Create Admin Account** — this registers you in Firebase Auth
4. You'll be logged in automatically

> For subsequent logins, use **Sign In** with the same credentials.

### 4. Developer Photo
In `pages/about.html`, find this line:
```html
<img src="https://images.unsplash.com/..." alt="Finley Nyabuga" id="devPhoto" />
```
Replace the `src` with your actual photo URL or a relative path like `../assets/finley.jpg`.

---

## Admin Portal Features

| Section | What You Can Do |
|---|---|
| **Daily Verse** | Set/update the verse shown sitewide |
| **Studies** | Publish/delete devotional studies |
| **Quotes** | Add inspirational quotes (shown randomly on homepage) |
| **Passages** | Add Bible passages for the Bible Study page |
| **Book Reviews** | Post official book reviews |
| **Prayer Requests** | View and moderate submitted requests |

---

## Public Features (No Login)

- 📖 Read daily verse, studies, passages, reviews
- 💬 Comment on any study
- 🙏 Submit prayer requests (with category filter)
- 📚 Recommend books on the Reviews page

---

## Design System

| Token | Value |
|---|---|
| Cream (background) | `#f7f3ec` |
| Amber (accent) | `#c8773a` |
| Charcoal (dark sections) | `#1e1b18` |
| Display font | DM Serif Display |
| Body font | Cormorant Garamond |
| UI font | Jost |

---

## Tech Stack
- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Backend:** Firebase Realtime Database
- **Auth:** Firebase Authentication (admin only)
- **Images:** Unsplash (swap with your own)
- **Fonts:** Google Fonts

---

*TaleStudy — Crafted with faith by Finley Nyabuga, Nairobi.*
*Tales Online IT Organization · talesonline.co.ke*
