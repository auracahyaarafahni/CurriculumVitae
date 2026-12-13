# Aura Arafahni — Personal Profile

Website profil personal Aura Cahya Arafahni, mahasiswa Sastra Jepang di Sekolah Tinggi Bahasa Asing JIA (STBA JIA), mulai kuliah tahun 2025.

## Konsep desain

Website ini mempertahankan bahasa visual dari rancangan sebelumnya: warna paper cream, warm beige, terracotta, dark brown, dan sage; tipografi Playfair Display, DM Sans, dan Noto Serif JP; serta layout editorial, foto berbingkai, kartu geometris, garis pemisah tipis, dan komposisi whitespace.

Konten jurnal/blog telah dihapus. Website berfokus pada profil personal dengan empat halaman utama:

- Beranda: perkenalan singkat dan ringkasan profil.
- Profil: identitas, pendidikan, pengalaman, media sosial, minat dan hobi.
- Portofolio: proyek dan penghargaan/sertifikat.
- Kontak: informasi kontak dan formulir pesan.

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

1. Buat repository bernama `Arafahni`.
2. Push seluruh source code ke branch `main`.
3. Buka **Settings → Pages** pada repository.
4. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
5. Workflow `.github/workflows/deploy.yml` akan membangun dan menerbitkan website setiap ada push ke branch `main`.

Konfigurasi `base` di `vite.config.js` saat ini menggunakan `/Arafahni/`. Jika nama repository diubah, sesuaikan nilai tersebut.

URL publik berbentuk:

```text
https://USERNAME.github.io/Arafahni/
```

## Mengubah data profil dan isi website

Semua data dapat diedit pada `src/data.js`:

- `profile`: nama, universitas, program studi, tahun masuk, email, lokasi, media sosial, dan minat.
- `projects`: daftar proyek portofolio.
- `experiences`: pengalaman kerja, organisasi, atau aktivitas.
- `achievements`: penghargaan dan sertifikat.

Foto hero di `src/main.js` adalah foto suasana Jepang sebagai aksen desain, bukan foto pribadi Aura. Area monogram AA pada halaman Profil dapat diganti dengan foto Aura ketika tersedia.

Data media sosial, email, pengalaman, dan penghargaan yang belum diberikan masih berupa placeholder/kosong. Kartu proyek adalah contoh struktur, bukan klaim pencapaian Aura.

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
