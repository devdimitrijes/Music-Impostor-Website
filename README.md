# Music Impostor website
Standalone landing page. It does not touch the mobile app.

## Run
    npm install
    cp .env.example .env.local
    npm run dev
    npm run build

## Branding
Logo, icons and og.png are in public/; screenshots in public/screenshots/ (listed in src/config.ts); colors at the top of src/styles.css.
For the social sharing image, set VITE_SITE_URL to the site address, ending in /.

## Deploy to GitHub Pages
1. Put this folder at the root of its own repository (keep package-lock.json) and push to main.
2. Settings > Pages > Source: GitHub Actions.
3. Publish a GitHub Release with the APK attached and copy the asset link.
4. Settings > Secrets and variables > Actions > Variables: add VITE_APK_DOWNLOAD_URL.
5. Actions > Deploy to GitHub Pages > Run workflow.

The release repository must be public for visitors to download the APK.
