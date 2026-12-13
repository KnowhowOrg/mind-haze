<p align="center">
  <img src="assets/hero.svg" alt="Mr. Haze — the Mind Reader, animated banner" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-7bd88f?style=for-the-badge&labelColor=1a1030"></a>
  <img alt="Built with Netlify Functions" src="https://img.shields.io/badge/backend-Netlify%20Functions-ffd24a?style=for-the-badge&labelColor=1a1030">
  <img alt="Status" src="https://img.shields.io/badge/status-chill%20%E2%86%92%20frustrated%20%E2%86%92%20ugly-e8493f?style=for-the-badge&labelColor=1a1030">
</p>

<img src="assets/divider.svg" width="100%">

A "mind reader" guessing-game prank, with a secret control room only you can access.
Your friend answers questions on the main page. You type the questions from a hidden
admin page, and Mr. Haze gets visibly less chill with every question — right up to a
full mood-and-color transformation for the big reveal.

<img src="assets/divider.svg" width="100%">

## ✨ What's inside

| | |
|---|---|
| 🎭 **Mood escalation** | Chill → frustrated → ugly, with color, smoke, and expression changes as the game goes on |
| 🫧 **Mr. Haze roams** | He floats to random spots on screen instead of sitting still |
| 🔒 **Admin-only control room** | Locked behind `ADMIN_PASSWORD`; the player never sees it |
| 👥 **Multiple admins** | Share one control room; the log tags who typed what |
| 📸 **Picture reveal** | Attach an image to the final guess |
| 👁️ **Opt-in "aura" camera** | Asks first, shows the player their own live feed the whole time, nothing saved |
| 🔁 **Clean refresh** | Reloading the player page always starts a brand-new game |
| 🎉 **PRANKED banner** | Appears 30 seconds after the final guess |

<img src="assets/divider.svg" width="100%">

## 🚀 Deploy it

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
npm install
```

1. Push this repo to your own GitHub (or just use your clone).
2. In [Netlify](https://app.netlify.com): **Add new site → Import an existing
   project → GitHub** → pick your repo.
   - Build command: *(leave blank)*
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
3. **Site configuration → Environment variables** → add `ADMIN_PASSWORD`
   (tick *Contains secret values*).
4. Deploy.

| Link | Who it's for |
|---|---|
| `https://yoursite.netlify.app/` | Your friend |
| `https://yoursite.netlify.app/boss.html` | You (needs the password) |

<img src="assets/divider.svg" width="100%">

## 🛠 Local dev (localhost only, nothing public)

Run the whole thing on your own machine with nobody outside your network able to
reach it — no Netlify site, no deploy, no public link at all.

```bash
npm install
npx netlify-cli login      # one-time, needed even for local-only dev
npx netlify-cli dev
```

- `netlify-cli dev` starts a local server, by default at **`http://localhost:8888`**,
  running `public/` and the function (`netlify/functions/api.mjs`) together —
  exactly like the real thing, just on your computer.
- Set your password for this session before starting it:
  ```bash
  ADMIN_PASSWORD=yourpassword npx netlify-cli dev
  ```
  (Windows PowerShell: `$env:ADMIN_PASSWORD="yourpassword"; npx netlify-cli dev`)
- Open these on the *same* computer:
  - Player: `http://localhost:8888/`
  - Admin: `http://localhost:8888/boss.html`
- To let a friend on your **same Wi-Fi** (not the whole internet) join, find your
  computer's local IP (`ipconfig` on Windows, `ifconfig`/`ip a` on Mac/Linux —
  something like `192.168.1.23`) and have them open
  `http://192.168.1.23:8888/` instead of `localhost`. Your computer has to stay
  on and running `netlify-cli dev` the whole time.
- `Ctrl+C` stops the server; nothing is reachable once it's closed, and nothing
  was ever deployed anywhere.

<img src="assets/divider.svg" width="100%">

## 🧭 Stack

- Plain HTML/CSS/JS front end (`public/`)
- One Netlify Function (`netlify/functions/api.mjs`) for shared game state
- [Netlify Blobs](https://docs.netlify.com/blobs/overview/) — no database needed

<img src="assets/divider.svg" width="100%">

## 🤝 Contributing

Issues and PRs welcome: new moods, question packs, better animations, all good.

## 📜 License

MIT — see [LICENSE](LICENSE).

<p align="center"><img src="assets/footer.svg" alt="Built with consent in mind" width="100%"></p>
