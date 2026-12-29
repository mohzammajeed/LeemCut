# LeemCut Website

Static landing page for **LeemCut** — a free CapCut alternative for Android with no watermark and no Pro paywall.

## Setup Checklist

1. **Add the built APK**:
   - Place `LeemCut.apk` beside `index.html`, **or** upload it to a GitHub Release and set `apkUrl` in `config.js` to that direct download URL. (Note: Cloudflare Pages limits individual static files to 25 MiB; GitHub Releases supports larger APKs.)
   - Set `apkAvailable: true` in `config.js` once the APK is live.
2. **Update your domain**:
   - Replace `https://leemcut.pages.dev` in `index.html`, `support.html`, `robots.txt`, and `sitemap.xml` if you deploy to a different URL (for example, `https://mohzammajeed.github.io/LeemCut`).
3. **Edit details**:
   - Update `version`, `size`, `minAndroid`, `socials`, and `donate` numbers in `config.js`.
