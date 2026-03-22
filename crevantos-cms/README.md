# Crevantos CMS — Setup & Usage Guide

## 📁 Files Included

```
crevantos-cms/
├── admin.html          ← Main CMS admin panel (open this to manage content)
├── js/
│   └── cms-bridge.js  ← Add this to every website page
├── data/
│   └── db.json        ← Sample data reference (actual data in browser localStorage)
└── README.md
```

---

## 🚀 Step 1 — Add CMS Bridge to Your Website

Add this ONE line to every HTML page in your Crevantos website, just before `</body>`:

**For root pages** (index.html, 404.html):
```html
<script src="./crevantos-cms/js/cms-bridge.js"></script>
```

**For pages in subfolders** (about/, services/, blog/, contact/):
```html
<script src="../crevantos-cms/js/cms-bridge.js"></script>
```

**For pages 2 levels deep** (services/seo/, blog/post-name/):
```html
<script src="../../crevantos-cms/js/cms-bridge.js"></script>
```

---

## 🔐 Step 2 — Access the Admin Panel

1. Go to: `your-site.com/crevantos-cms/admin.html`  
   Or locally: open `admin.html` in your browser

2. Login with:
   - **Username:** admin
   - **Password:** `crevantos2025`

---

## ✏️ Step 3 — Edit Pages

1. Go to **Pages** in the sidebar
2. Click **✏️ Edit** next to any page
3. Change headings, subheadings, CTAs, meta title/description
4. Click **💾 Save Page**
5. Changes apply instantly to your website ✅

---

## 📰 Step 4 — Create Blog Posts

1. Click **Blog Posts** in sidebar OR click **+ New Post**
2. Fill in:
   - Title (auto-generates the URL slug)
   - Content (rich WYSIWYG editor with formatting)
   - Category, Tags
   - Featured Image (upload from your computer)
   - SEO meta title & description
3. Click **Publish** or **Save Draft**

---

## 🖼 Step 5 — Upload Media

1. Go to **Media Library**
2. Drag & drop images OR click to browse
3. Supports: JPG, PNG, WebP, GIF (max 10MB each)
4. Images are stored and reusable across posts

---

## ⚙️ Step 6 — Site Settings

1. Go to **Settings**
2. Change:
   - Site name & tagline
   - Contact info (email, phone, address)
   - Primary & secondary brand colors (instant preview)
   - Font family (8 options)
   - Admin password
3. Click **Save All Settings**

---

## 🔄 How It Works

- All content is saved in your browser's **localStorage**
- The `cms-bridge.js` script reads that data and applies it to your pages
- No backend/server needed — works on GitHub Pages, Netlify, etc.

### Data Export / Import
- **Export:** Settings → Export CMS Data → saves a `.json` backup file
- **Import:** Settings → Import Data → restore from backup

---

## 🔧 Troubleshooting

**Changes not appearing on website?**
- Make sure `cms-bridge.js` is added to the page
- Check the correct relative path (`./`, `../`, `../../`)
- Hard refresh: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)

**Forgot password?**
- Open browser DevTools → Application → localStorage
- Find key `crv_cms_db` → edit the `admin_password` field

**Want to reset all data?**
- Open DevTools → Application → localStorage → Delete `crv_cms_db`

---

## 📋 CMS Features Summary

| Feature | Status |
|---|---|
| Page content editor | ✅ |
| SEO meta editor with preview | ✅ |
| Blog post WYSIWYG editor | ✅ |
| Rich text formatting (bold, italic, headings, lists, links) | ✅ |
| Featured image upload | ✅ |
| Tags & categories | ✅ |
| Auto-generated URL slugs | ✅ |
| Draft / Published status | ✅ |
| Media library | ✅ |
| Color picker for brand colors | ✅ |
| Font selector | ✅ |
| Site settings | ✅ |
| Password-protected login | ✅ |
| Export / Import data | ✅ |
| Autosave indicator | ✅ |
| Admin toolbar on website | ✅ |
| Live SEO preview | ✅ |
| Character counters | ✅ |

---

**Default Password:** `crevantos2025`  
Change it in Settings after first login.
