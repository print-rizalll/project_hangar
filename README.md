# Rizal.hangar — Personal Portfolio Website

Website portofolio pribadi berbasis **Single Page Application (SPA)** untuk menampilkan profil, keahlian teknis, riwayat pendidikan dan pengalaman, serta daftar proyek mandiri milik **Muhammad Fahrizal Dani** (Mahasiswa S1 Teknik Informatika, Universitas Mulawarman).

Bertema putih dengan satu aksen hijau, responsif, dan dibangun **tanpa library UI atau animasi** di luar React dan Tailwind CSS.

---

## Fitur

- Navbar yang menandai bagian yang sedang dibaca, dengan menu mobile.
- Animasi reveal saat scroll (`Reveal.jsx`), mati kalau perangkat meminta *reduced motion*.
- Bagian Tentang dengan panel buka-tutup untuk skill dan riwayat.
- Projek dengan filter kategori. Projek pertama di `src/data/projects.js` tampil paling besar.
- Tombol kirim email dan salin email dengan notifikasi.

## Panduan Desain

Warna, huruf, ukuran, dan radius ada di blok `@theme` pada `src/index.css`.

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
src/
├── components/   # Navbar, Hero, ProfileCode, About, Skills, Timeline, Projects, Reveal, Icons
├── data/         # projects.js, timeline.js, profile.js, links.js
├── App.jsx       # Layout utama, kontak & notifikasi
├── hooks.js      # Penanda bagian aktif di navbar
├── index.css     # Token desain & kelas bersama
└── main.jsx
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
| `profile.png` | Foto profil di bagian *About Me* | `4:5` (Portrait) |
| `project-1.png` | Thumbnail proyek 1 (*TravelHub*) | `16:9` (Landscape) |
| `project-2.png` | Thumbnail proyek 2  | `16:9` (Landscape) |
| `project-3.png` | Thumbnail proyek 3  | `16:9` (Landscape) |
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