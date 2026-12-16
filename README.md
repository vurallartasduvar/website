# Vurallar Taş Duvar İnşaat – Website (React + TypeScript + Vite)

## Lokal işlətmək
npm install
npm run dev      # test
npm run build    # dist/ qovluğu yaranır

## GitHub Pages-ə yükləmək
1. Yeni repo yarat, bütün faylları `main` branch-ə push et.
2. Repo > Settings > Pages > Source: **GitHub Actions**.
3. Push edəndə `.github/workflows/deploy.yml` avtomatik deploy edir.

## com.tr domaini bağlamaq
1. Repo > Settings > Pages > Custom domain: `sirketadi.com.tr` yaz, "Enforce HTTPS" aç.
2. Domain panelində DNS (apex domain üçün) 4 A qeydi:
   185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
   www üçün CNAME: `GITHUB_ISTIFADECI_ADI.github.io`
3. `public/CNAME` faylı yarat, içinə yalnız domaini yaz (məs: sirketadi.com.tr).
4. `public/robots.txt` və `public/sitemap.xml` içindəki `DOMAIN.com.tr` yazısını real domainlə əvəz et.
   `index.html`-dəki og:image üçün də tam URL (https://domain.com.tr/img/hero.webp) yaz.
