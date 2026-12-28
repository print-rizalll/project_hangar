# Rizal.hangar — Personal Portfolio Website

Website portofolio pribadi berbasis **Single Page Application (SPA)** untuk menampilkan profil, keahlian teknis, riwayat pendidikan dan pengalaman, serta daftar proyek mandiri milik **Muhammad Fahrizal Dani** (Mahasiswa S1 Teknik Informatika, Universitas Mulawarman).

Dirancang dengan tema gelap modern (*dark mode*), latar pola grid dengan *ambient glow*, tata letak padat bergaya bento-grid, responsif di desktop maupun perangkat mobile, serta dibangun **tanpa library animasi atau UI tambahan** di luar React dan Tailwind CSS.

---

## Fitur & Fungsi Utama

- **Floating Glass Navbar & Menu Mobile:** Navigasi 3 zona dengan efek *blur* kaca (`Home`, `About`, `Projek`), pintasan ikon GitHub & LinkedIn, tombol `Kontak`, serta *hamburger menu* responsif untuk layar HP.
- **Hero Section Bergaya Developer:** Dilengkapi *status strip* di bagian atas, ringkasan *Core Technologies*, kartu terminal `~/rizal.json` (dengan nomor baris, mini konsol `status --check`, dan *status bar*), serta dua kartu bento ringkas.
- **About Me Dinamis:** Komposisi foto profil rasio portrait (`4:5`) dengan lapisan bingkai miring, *ambient glow*, *floating glass badges*, bio singkat, dan 3 kartu fokus utama.
- **Panel *More About Me* (Expandable):** Menyembunyikan bagian **Tech Stack & Keahlian** (18 *tools* dalam 3 kartu bento grid 2 kolom) dan **Timeline Pendidikan & Pengalaman** (dilengkapi tab pergantian) dengan transisi buka-tutup halus berbasis CSS Grid.
- **Katalog Projek & Filter Kategori:** Menampilkan kartu proyek dengan *thumbnail* `16:9` (dilengkapi *fallback* otomatis jika file gambar belum tersedia), filter dinamis (`Semua`, `Web`, `AI`, `Tools`), serta tombol penuh menuju repositori GitHub.
- **Kontak Interaktif & Toast Notification:** Menyediakan tombol `mailto:`, tombol **Salin Email** berbasis Clipboard API dengan notifikasi *toast*, serta tautan langsung ke GitHub dan LinkedIn.
- **Animasi Scroll Ringan:** Menggunakan `IntersectionObserver` bawaan browser lewat komponen `Reveal.jsx` untuk memunculkan elemen secara halus saat halaman digulir.
- **Favicon & Pratinjau Tautan (SEO):** Menggunakan `favicon.svg` kustom serta *meta tag* Open Graph & Twitter Card di `index.html` untuk tampilan pratinjau yang rapi saat tautan dibagikan.

---

## Spesifikasi & Tech Stack

| Kategori | Teknologi / Spesifikasi |
| :--- | :--- |
| **Frontend Library** | React (JavaScript / JSX) |
| **Build Tool & Dev Server** | Vite |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS |
| **Linter** | ESLint |
| **Animasi & Interaksi** | IntersectionObserver API & CSS Grid Transition |
| **Fitur Browser** | Clipboard API (`navigator.clipboard`) |
| **Target Deployment** | Vercel (direncanakan) |
| **Bahasa Konten** | Bahasa Indonesia |

---

## Struktur Proyek

```text
hangar/
├── public/
│   ├── favicon.svg           # Ikon kustom tab browser
│   ├── icons.svg             # Sprite SVG bawaan template
│   └── images/               # Aset gambar statis (foto, thumbnail, OG preview)
│       ├── profile.jpg
│       ├── project-1.jpg
│       ├── project-2.jpg
│       ├── project-3.jpg
│       └── og-preview.png
├── src/
│   ├── components/
│   │   ├── About.jsx         # Bagian About Me + panel More About Me
│   │   ├── Hero.jsx          # Hero, status strip, terminal ~/rizal.json & bento
│   │   ├── Navbar.jsx        # Floating glass navbar & menu mobile
│   │   ├── Projects.jsx      # Katalog projek, filter kategori & tombol GitHub
│   │   ├── Reveal.jsx        # Wrapper animasi scroll (IntersectionObserver)
│   │   ├── Skills.jsx        # Grid Tech Stack & Keahlian (18 tools)
│   │   └── Timeline.jsx      # Timeline tab Pendidikan & Pengalaman
│   ├── data/
│   │   ├── projects.js       # Data daftar proyek (judul, kategori, tech, repo)
│   │   └── timeline.js       # Data riwayat pendidikan & pengalaman
│   ├── App.jsx               # Root layout, background grid, footer & toast
│   ├── index.css             # Konfigurasi Tailwind CSS v4 & pola grid
│   └── main.jsx              # Entry point React ke DOM
├── .gitignore
├── eslint.config.js          # Aturan pemeriksaan kode ESLint
├── index.html                # Kerangka HTML tunggal + meta tag Open Graph
├── package.json              # Daftar dependensi & skrip npm
├── package-lock.json
├── README.md
└── vite.config.js            # Konfigurasi Vite, React & Tailwind plugin
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js & npm** (disarankan versi LTS)
- **Git**

### Langkah Instalasi

1. Clone repositori dan masuk ke folder proyek:
   ```bash
   git clone [https://github.com/print-rizalll/hangar.git](https://github.com/print-rizalll/hangar.git)
   cd hangar
   ```

2. Install seluruh dependensi:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```

4. Buka alamat lokal yang tampil di terminal (biasanya `http://localhost:5173`).

### Perintah yang Tersedia

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server lokal dengan *Hot Module Replacement* |
| `npm run build` | Mengompilasi aplikasi menjadi file statis di folder `dist/` |
| `npm run preview` | Menjalankan pratinjau hasil *build* produksi secara lokal |
| `npm run lint` | Memeriksa kualitas kode dan potensi error dengan ESLint |

---

## Pengelolaan Aset Gambar

Letakkan file gambar lokal di dalam folder `public/images/` dengan penamaan berikut (apabila file belum tersedia, komponen akan otomatis menampilkan *placeholder* cadangan):

| Nama File | Fungsi | Rasio Ideal |
| :--- | :--- | :--- |
| `profile.jpg` | Foto profil di bagian *About Me* | `4:5` (Portrait) |
| `project-1.jpg` | Thumbnail proyek 1 (*TravelHub*) | `16:9` (Landscape) |
| `project-2.jpg` | Thumbnail proyek 2  | `16:9` (Landscape) |
| `project-3.jpg` | Thumbnail proyek 3  | `16:9` (Landscape) |
| `og-preview.png` | Gambar pratinjau WhatsApp / LinkedIn | `1200×630` px |

---

## Deployment

Proyek ini disiapkan untuk di-*deploy* ke **Vercel** melalui integrasi repositori GitHub. Proses *build* otomatis menggunakan perintah `npm run build` dengan direktori output `dist/`.

---

## Pembuat

**Muhammad Fahrizal Dani** (Rizal)
S1 Teknik Informatika — Universitas Mulawarman, Samarinda

- **GitHub:** [@print-rizalll](https://github.com/print-rizalll)
- **LinkedIn:** [m-fahrizal-dani-801428449](https://www.linkedin.com/in/m-fahrizal-dani-801428449/)
- **Email:** [muhammadfahrizaldani@gmail.com](mailto:muhammadfahrizaldani@gmail.com)

---

## Catatan Penggunaan

© 2026 Muhammad Fahrizal Dani. Kode dan struktur proyek ini terbuka untuk dijadikan referensi belajar dengan tetap mencantumkan atribusi pembuat.