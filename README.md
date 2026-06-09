# Kanto Gauntlet 🎮

A free, fan-made Pokémon challenge game: build a team of 6 from all 151 Kanto Pokémon and see if you can sweep all 8 gyms, the Elite Four, and the Champion.

Built with React + Vite.

---

## 🚀 How to put this online (start to finish)

You'll do three things: **(1)** put the code on GitHub, **(2)** connect it to Vercel, **(3)** point your Porkbun domain at it. Total time: ~15 minutes.

### Step 1 — Put the code on GitHub

1. Go to <https://github.com> and sign in (create a free account if needed).
2. Click the **+** top-right → **New repository**.
3. Name it `kanto-gauntlet`, leave it **Public**, and **don't** tick "add a README" (you already have one). Click **Create repository**.
4. GitHub now shows you a page with commands. You want the **"…or push an existing repository from the command line"** section — but the easiest no-terminal way is:
   - On the new empty repo page, click **uploading an existing file**.
   - Drag in **every file and folder from this project** (the whole `kanto-gauntlet` folder's contents — `src/`, `public/`, `index.html`, `package.json`, `vite.config.js`, `.gitignore`, this README).
   - **Important:** do NOT upload the `node_modules` or `dist` folders if they exist — the `.gitignore` handles this, but if you're dragging manually, skip them. Vercel rebuilds them itself.
   - Scroll down, click **Commit changes**.

### Step 2 — Deploy on Vercel

1. Go to <https://vercel.com> and click **Sign Up** → **Continue with GitHub** (this links the two accounts).
2. On your Vercel dashboard, click **Add New… → Project**.
3. Find `kanto-gauntlet` in the list and click **Import**.
4. Vercel auto-detects it's a Vite project — you don't need to change any settings. Just click **Deploy**.
5. Wait ~60–90 seconds. You'll get a live URL like `kanto-gauntlet.vercel.app`. **It's live — anyone can play it now.**

### Step 3 — Point your Porkbun domain at it

First buy your domain on Porkbun (e.g. `kantogauntlet.com`), then:

1. In **Vercel**: open your project → **Settings → Domains** → type your domain (e.g. `kantogauntlet.com`) → **Add**.
2. Vercel shows you DNS records to add (usually an **A record** pointing to `76.76.21.21`, and a **CNAME** for `www`). Keep this tab open.
3. In **Porkbun**: go to your domain → **DNS Records** (the same screen you used for academate.co).
   - Add the **A record** Vercel gave you (host blank or `@`, answer `76.76.21.21`).
   - Add the **CNAME** for `www` pointing to `cname.vercel-dns.com`.
4. Save. DNS can take anywhere from a few minutes to a couple of hours to propagate. Vercel's Domains page will show a green tick when it's connected, and HTTPS is set up automatically.

That's it — your domain now serves the game with a padlock.

---

## 🛠 Running it locally (optional)

If you want to tweak the game on your own machine first:

```bash
npm install      # one-time, downloads dependencies
npm run dev      # starts a local server, usually at http://localhost:5173
```

Edit `src/App.jsx`, save, and the browser updates instantly. When happy, push the changes to GitHub and Vercel redeploys automatically.

## 📁 What's in here

```
kanto-gauntlet/
├── index.html          ← page shell + social-share meta tags
├── package.json        ← project dependencies
├── vite.config.js      ← build config
├── public/
│   └── favicon.svg      ← the Poké Ball tab icon
└── src/
    ├── main.jsx         ← mounts the app
    └── App.jsx          ← the entire game
```

## 💡 Updating the game later

Any change you push to the GitHub repo's main branch triggers Vercel to rebuild and redeploy automatically — usually live within a minute. No manual steps.

---

*A Piece Together Builds project. Fan-made; not affiliated with or endorsed by Nintendo, Game Freak, or The Pokémon Company.*
