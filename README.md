# Mr. Haze — the Mind Reader

A "mind reader" guessing game prank, with a secret control room only you can access.

**Live demo flow:** your friend opens the main page and answers questions. You (the
admin) type the questions from a hidden control room, and can drop in a picture for
the big reveal.

## Features
- Chill → frustrated → ugly mood escalation as the game goes on, with Mr. Haze
  floating around the screen
- Auto-questions kick in if the admin goes quiet
- Admin-only control room, locked behind a password (`ADMIN_PASSWORD`)
- Optional live "aura" camera share — opt-in, shown to the player the whole time,
  and never saved (see `netlify/functions/api.mjs`)
- Multiple admins can share the control room at once; the log tags who typed what,
  and the player never sees that log
- A refresh always starts a brand-new game
- Final "PRANKED BY ..." reveal, 30 seconds after the last guess

## Stack
- Plain HTML/CSS/JS for the front end (`public/`)
- One Netlify Function (`netlify/functions/api.mjs`) for shared game state
- [Netlify Blobs](https://docs.netlify.com/blobs/overview/) for storage — no database to set up

## Deploy it yourself

1. **Fork or clone this repo.**
2. **Push it to your own GitHub account** (see below if you got this as a zip).
3. In [Netlify](https://app.netlify.com), click **Add new site → Import an existing
   project**, pick GitHub, and select your repo.
   - Build command: leave blank
   - Publish directory: `public`
   - Functions directory: `netlify/functions` (auto-detected from `netlify.toml`)
4. Before the first deploy (or right after), go to **Site configuration →
   Environment variables** and add:
   - `ADMIN_PASSWORD` = whatever you want your control-room password to be
   (tick "Contains secret values")
5. Deploy.

Your links:
- Player: `https://yoursite.netlify.app/`
- Admin / control room: `https://yoursite.netlify.app/boss.html`

## Pushing this to your own GitHub repo

If you downloaded this as a zip rather than cloning it with git, turn it into a
repo first:

```bash
cd mindreader
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Create the empty `YOUR-REPO` on github.com first (no README/license, so there's
nothing to conflict with), then swap the remote URL above for your own.

## Local development

```bash
npm install
npx netlify-cli dev
```

This serves `public/` and the function together on `localhost:8888`, with your
`ADMIN_PASSWORD` pulled from `netlify env:set` or a local `.env` file (git-ignored).

## Notes
- State is shared globally per deploy (one game at a time). Fine for pranking one
  friend; not meant for concurrent strangers.
- The admin log and the "aura" camera feed are gated by `x-pass` header matching
  `ADMIN_PASSWORD` — treat this value like a real secret.
