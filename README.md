# Sotoy Level: Dewa — landing page

Landing page buat film pendek 3D toon **Sotoy Level: Dewa** (2 menit 25 detik, 1080×1920, 30 fps, voice-over Indonesia).

- `src/app/page.tsx` — halaman utama
- `src/components/templates/film-page.tsx` — hero, pemutar video + lompat babak, naskah, still adegan, ajakan bagikan
- `src/components/templates/film/` — token desain, doodle, kursor, komponen bersama
- `src/data/film.ts` — data film: spesifikasi, babak, naskah, daftar still
- `public/video/alul-3d.mp4` — videonya (86 MB)
- `public/stills/` — poster dan 4 still yang diambil dari video
- `public/fonts/film/` — font yang di-host sendiri (Anton, Caveat, Inter Tight)

Proyek render filmnya ada di `toon-projects/alul-toon`.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
```

## Deploy (GitHub Pages)

Repo: https://github.com/tagihanmu/khariszone-ai-animation
Live: https://tagihanmu.github.io/khariszone-ai-animation/

```bash
STATIC_EXPORT=1 npm run build
# push isi out/ ke branch gh-pages (Pages serve dari gh-pages /)
```
