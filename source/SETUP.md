# NeonWave — Phase 0 Setup Guide
> Every command is copy-paste ready. Run them one at a time in order.
> Open Terminal on your Mac to begin.

---

## Step 1 — Navigate to your NeonWave folder

```bash
cd ~/Desktop/NeonWave
```

---

## Step 2 — Install Python via Homebrew

```bash
brew install python
```

**Verify it worked:**
```bash
python3 --version
```
You should see something like: `Python 3.12.x`

---

## Step 3 — Install yt-dlp via Homebrew

```bash
brew install yt-dlp
```

**Verify it worked:**
```bash
yt-dlp --version
```
You should see a version number like: `2024.xx.xx`

---

## Step 4 — Install ffmpeg via Homebrew

```bash
brew install ffmpeg
```

**Verify it worked:**
```bash
ffmpeg -version
```
You should see `ffmpeg version ...` at the top.

---

## Step 5 — Install Docker Desktop

1. Go to: https://www.docker.com/products/docker-desktop/
2. Click **"Download for Mac — Apple Silicon"**
3. Open the downloaded `.dmg` file
4. Drag Docker to your Applications folder
5. Open Docker from Applications and follow the setup wizard
6. Wait until the Docker icon in your menu bar shows **"Docker Desktop is running"**

**Verify it worked:**
```bash
docker --version
```
You should see: `Docker version 24.x.x` or higher.

---

## Step 6 — Start the PostgreSQL database

```bash
docker compose up -d
```

**Verify it worked:**
```bash
docker ps
```
You should see a container named `neonwave-db` with status `Up`.

> **Note:** The database is set up but not wired into the MVP yet. It's ready for post-MVP features like playlists.

---

## Step 7 — Install ytmusicapi (Python package)

```bash
pip3 install ytmusicapi
```

**Verify it worked:**
```bash
pip3 show ytmusicapi
```
You should see package info including `Name: ytmusicapi`.

---

## Step 8 — Initialize git

```bash
git init
git add .
git commit -m "chore: initial project skeleton + docs"
```

---

## Step 9 — Verify everything is ready

Run each of these and confirm each one returns a version number, not an error:

```bash
python3 --version
yt-dlp --version
ffmpeg -version
docker --version
docker ps
pip3 show ytmusicapi
```

---

## ✅ Phase 0 Complete

Once all verifications pass, type **"proceed"** and Phase 1 (the complete backend) will be built.

---

## Quick Reference — Running NeonWave (after full setup)

```bash
# Terminal 1 — Start backend
cd ~/Desktop/NeonWave/backend
npm run dev

# Terminal 2 — Start frontend
cd ~/Desktop/NeonWave/frontend
npm run dev

# Then open your browser to:
# http://localhost:5173
```

---

## Troubleshooting

**Homebrew not found?**
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Docker won't start?**
Make sure you opened Docker Desktop from Applications at least once. It needs to be running in the background.

**pip3 not found?**
```bash
brew install python
```
Then retry `pip3 install ytmusicapi`.

**Port 5433 already in use?**
```bash
docker compose down
docker compose up -d
```