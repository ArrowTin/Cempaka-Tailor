# Cempaka Tailor — Web Demo Kustomisasi Pakaian

Situs demo untuk **Cempaka Tailor** (penjahit, Bengkayang, Kalimantan Barat). Pengunjung dapat merancang pakaian custom: memilih bentuk desain, kain, motif, dan ukuran, lalu melihat hasilnya dalam **pratinjau 3D**.

> **Status:** versi demo. Belum menerima pesanan sungguhan. Semua isi katalog dan opsi masih berlabel **"Contoh"** sampai pemilik mengonfirmasi data final.

Tautan situs: _(akan diisi setelah situs tayang)_

## Pengembang

**TinDev**

## Dukung pengembang

Jika proyek ini bermanfaat, dukungan dapat diberikan lewat: https://www.paypal.com/paypalme/andrianustinas

## Fitur utama

- **Beranda**: hero dengan pratinjau 3D (lazy-load), penjelasan alur, sorotan katalog, dan cuplikan pilihan desain.
- **Katalog**: contoh desain pakaian dengan filter jenis dan tombol "Pakai desain ini" untuk memuat preset ke konfigurator.
- **Konfigurator custom**: pilih bentuk desain, kain, motif, warna, isi ukuran, lihat pratinjau 3D, dan ringkasan desain.
- **Aksesibilitas & fallback**: kontrol HTML berlabel, fokus keyboard terlihat, area sentuh ≥44px, `prefers-reduced-motion` dihormati, dan fallback poster statis bila WebGL/3D tidak tersedia.

## Teknologi

- Vite 8, React 19, TypeScript 7
- three.js + React Three Fiber + Drei (pratinjau 3D)
- Zustand (state konfigurator)
- Tailwind CSS 4 + CSS token custom
- Biome (lint/format), Vitest (tes)

Versi pasti mengikuti `package.json` dan `package-lock.json`.

## Struktur proyek

Struktur folder utama yang ikut di-commit:

```text
.
├── index.html
├── package.json
├── public/
├── scripts/
│   └── preflight.sh
└── src/
    ├── animations/          # reveal scroll, util animasi
    ├── app/                 # routing App
    ├── components/          # layout, meta, util UI
    ├── content/             # data contoh: bentuk, kain, motif, ukuran, katalog, fitur
    ├── features/
    │   └── configurator/    # store, stepper, form, validasi ukuran
    ├── pages/               # beranda, katalog, desain, 404
    ├── styles/              # token & global CSS
    └── three/               # core 3D, garment, materials, scenes
```

Dokumen kerja internal (`docs/`, `TASKS.md`, `PROGRESS.md`, `.agents/`, `graphify-out/`) tidak ikut di-commit.

## Menjalankan lokal

Prasyarat: **Node.js ≥ 18.3** dan **npm**.

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run lint       # Biome check
npm run typecheck  # TypeScript check
npm test           # Vitest
npm run build      # build produksi
npm run preview    # preview build
```

## Memperbarui konten oleh klien

Pada versi demo, pembaruan konten dilakukan oleh pengembang. Pemilik cukup mengirim data terbaru.

Sumber data contoh ada di `src/content/`:

- `garments.ts` — bentuk pakaian
- `fabrics.ts` — kain
- `patterns.ts` — motif
- `measurements.ts` — titik ukur & preset ukuran
- `catalog.ts` — item katalog
- `config.features.ts` — fitur yang sengaja dimatikan saat demo (`whatsappCta`, `googleRating`, `realPhotos`, `orderSubmit`)

Semua data yang belum dikonfirmasi pemilik harus tetap berlabel **"Contoh"**.

## Konfigurasi

- Tidak ada variabel lingkungan/secret untuk versi demo.
- Demo memakai `<meta name="robots" content="noindex">` sampai pemilik menyetujui publikasi.
- Deploy, domain, dan hosting belum diputuskan.

## QA / keterbatasan verifikasi

Checklist QA proyek ada di `docs/08-qa-deploy-serah-terima.md` (dokumen kerja internal, tidak di-commit). Pada lingkungan pengembangan ini, verifikasi otomatis yang lulus: lint, typecheck, test, build, dan smoke HTTP dev server. Pemeriksaan visual lintas perangkat/browser nyata dan Lighthouse belum dijalankan; hasilnya perlu dikonfirmasi saat QA manual/pra-rilis.

## Dukungan & kontak

Untuk melaporkan masalah, hubungi pengembang (**TinDev**). Jam respons dan kontak: _(akan diisi)_.

## Lisensi / hak cipta

Sesuai kesepakatan dengan pemilik usaha _(akan diisi)_.
