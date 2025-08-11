
# Reseller Intelligence (Temporary + Pro Mode) — Codespaces Ready + Health Check

Features:
- Temporary Mode (ephemeral) & Pro Mode (persistent via IndexedDB)
- CSV Import/Export
- `/health` endpoint (port 8080) to verify container networking
- Devcontainer forwards 5173 (Vite) and 8080 (Health)

## Run in GitHub Codespaces
1. Push this folder to a new GitHub repo.
2. Click **Code → Create codespace on main**.
3. In the terminal, verify the container is reachable:
   ```bash
   npm run health
   ```
   Open the forwarded **8080** port → visit `/health` (you should see "✅ App container is running").
4. Stop health server (Ctrl+C), then start the app:
   ```bash
   npm run dev:cs
   ```
   Click the forwarded **5173** port to open the app.

## Run locally
```bash
npm install
npm run health   # optional check on http://localhost:8080/health
npm run dev
```
