# Aura Arafahni — Personal Profile

Website profil personal Aura Cahya Arafahni, mahasiswa Sastra Jepang di Sekolah Tinggi Bahasa Asing JIA (STBA JIA).

## Pembaruan konten profil

Halaman Profil kini memuat:

- **Perjalanan akademik:** SMK Ananda Mitra Industri Deltamas (2019–2022), Jurusan Teknik Elektronika Industri; serta STBA JIA (2025–sekarang), Program Studi Sastra Jepang.
- **Pengalaman & aktivitas:** Japanese Week (2020) dan program magang di Jepang / Jisshusei (Juli 2023–2024).
- **Minat dan ketertarikan:** Travelling, Hiking, dan Watching Movies.

Teks telah dirapikan dari sisi ejaan dan alur kalimat tanpa mengubah informasi utama yang diberikan.

## Konsep desain

Website mempertahankan bahasa visual sebelumnya: paper cream, warm beige, terracotta, dark brown, dan sage; tipografi Playfair Display, DM Sans, dan Noto Serif JP; serta layout editorial, foto berbingkai, kartu geometris, garis pemisah tipis, dan whitespace.

Website berfokus pada profil personal dengan empat halaman utama:

- **Beranda:** perkenalan singkat dan ringkasan profil.
- **Profil:** identitas, perjalanan akademik, pengalaman & aktivitas, media sosial, serta minat dan ketertarikan.
- **Portofolio:** proyek dan penghargaan/sertifikat.
- **Kontak:** informasi kontak dan formulir pesan.

## Teknologi

- Vanilla JavaScript (tanpa React)
- HTML melalui template render JavaScript
- Tailwind CSS v4 melalui plugin Vite
- CSS khusus untuk identitas visual dan responsive layout
- Vite untuk development dan build

## Menjalankan di komputer lokal

Pastikan Node.js 20.19+ atau 22.12+ terpasang.

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Build untuk produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Deploy ke GitHub Pages

1. Push source code ke branch `main` pada repository `CurriculumVitae`.
2. Buka **Settings → Pages** pada repository.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan membangun dan menerbitkan website setiap ada push ke branch `main`.

Konfigurasi `base` di `vite.config.js` menggunakan `/CurriculumVitae/`, sesuai nama repository saat ini. Jika nama repository diubah, sesuaikan nilai tersebut.

URL publik saat ini berbentuk:

```text
https://auracahyaarafahni.github.io/CurriculumVitae/
```

## Mengubah data profil dan isi website

Semua data dapat diedit pada `src/data.js`:

- `profile`: nama, universitas, program studi, tahun masuk, email, lokasi, media sosial, dan ringkasan minat.
- `education`: riwayat pendidikan dan uraian perjalanan akademik.
- `experiences`: pengalaman dan aktivitas.
- `interestDetails`: nama minat, aksara Jepang, dan deskripsi tiap minat.
- `projects`: daftar proyek portofolio.
- `achievements`: penghargaan dan sertifikat.

Foto hero di `src/main.js` adalah foto suasana Jepang sebagai aksen desain, bukan foto pribadi Aura. Area monogram AA pada halaman Profil dapat diganti dengan foto Aura ketika tersedia.

Kartu proyek masih merupakan contoh struktur, bukan klaim pencapaian Aura. Tambahkan hanya proyek, penghargaan, dan informasi lain yang benar-benar dimiliki.

## Struktur folder

```text
aura-personal-profile/
├── .github/workflows/deploy.yml
├── public/favicon.svg
├── src/
│   ├── data.js
│   ├── main.js
│   ├── index.css
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```
