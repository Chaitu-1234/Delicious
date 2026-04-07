# TruVii Deployment Guide (Click-by-click)

## Backend VPS (AWS/DigitalOcean/Hostinger)

1. Click **Create Server/Droplet/Instance** in your provider console.
2. Select **Ubuntu 22.04 LTS**, minimum **2 vCPU / 4 GB RAM**.
3. Click **Networking**, open inbound ports **22, 80, 443, 4000**.
4. Click **Create** and copy server public IP.
5. Open terminal and run: `ssh root@YOUR_SERVER_IP`.
6. Run: `apt update && apt install -y curl git nginx`.
7. Run: `curl -fsSL https://deb.nodesource.com/setup_20.x | bash -`.
8. Run: `apt install -y nodejs mongodb redis-server`.
9. Run: `npm i -g pm2`.
10. Run: `git clone <your_repo_url> && cd Delicious/truvii/backend`.
11. Run: `cp .env.example .env` and edit with `nano .env`.
12. Run: `npm install`.
13. Run: `npm run seed`.
14. Run: `pm2 start src/server.js --name truvii-backend`.
15. Run: `pm2 save && pm2 startup` and execute generated command.
16. Run: `nano /etc/nginx/sites-available/truvii`.
17. Paste reverse proxy config to route `api.yourdomain.com` to `localhost:4000`.
18. Run: `ln -s /etc/nginx/sites-available/truvii /etc/nginx/sites-enabled/`.
19. Run: `nginx -t`.
20. Run: `systemctl restart nginx`.
21. In domain registrar DNS, click **Add A Record** for `api` pointing to VPS IP.
22. Run: `apt install -y certbot python3-certbot-nginx`.
23. Run: `certbot --nginx -d api.yourdomain.com`.
24. Open `https://api.yourdomain.com/health` in browser.

## React web apps

1. On VPS or CI machine, open `truvii/frontend/admin-web`.
2. Run: `npm install && npm run build`.
3. Copy `dist/` to web root (`/var/www/truvii-admin`).
4. Repeat for `truvii/frontend/vendor-web`.
5. Configure two Nginx server blocks (`admin.yourdomain.com`, `vendor.yourdomain.com`).
6. Reload Nginx: `systemctl reload nginx`.

### Vercel alternative
1. Click **New Project** in Vercel.
2. Import repository.
3. Set root directory to `truvii/frontend/admin-web`.
4. Add env var `VITE_API_URL=https://api.yourdomain.com/api/v1`.
5. Click **Deploy**.
6. Repeat for vendor-web.

## Mobile APK build (Expo)

1. Install Node LTS locally.
2. Run: `npm i -g eas-cli`.
3. In `truvii/frontend/customer-app`, run `npm install`.
4. Run: `npx eas build:configure`.
5. Click/select **Android** when prompted.
6. Run: `npx eas build -p android --profile preview`.
7. Open generated EAS URL and download APK.
8. Repeat same steps in `truvii/frontend/rider-app`.
9. On Android device, enable **Install unknown apps**.
10. Tap APK file to install locally.
