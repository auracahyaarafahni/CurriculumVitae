export const profile = {
  name: 'Aura Cahya Arafahni',
  nickname: 'Aura',
  university: 'Sekolah Tinggi Bahasa Asing JIA (STBA JIA)',
  major: 'Sastra Jepang',
  enrollment: '2025 - Sekarang',
  tagline: 'Personal profile · Mahasiswa Sastra Jepang',
  intro: 'Saya Aura Cahya Arafahni, mahasiswa Sastra Jepang yang memiliki ketertarikan pada bahasa, sastra, dan budaya Jepang. Ketertarikan tersebut mulai tumbuh sejak saya duduk di bangku SMK dan semakin berkembang melalui pengalaman belajar serta berinteraksi langsung dengan masyarakat Jepang.',
  intro1: 'Melalui profil ini, saya ingin memperkenalkan latar belakang pendidikan, pengalaman, serta minat yang membentuk perjalanan saya. Pengalaman belajar dan bekerja di Jepang juga membantu saya mengenal budaya kerja, kebiasaan, dan kehidupan masyarakat setempat secara lebih dekat.',
  email: 'fahnicahya21@gmail.com',
  location: 'Cikarang Selatan, Kabupaten Bekasi, Jawa Barat, Indonesia',
  socialLinks: [
    { label: 'Instagram', handle: '@uraa.pan', href: 'https://www.instagram.com/cumara.xx?cnvx=bDczNTZ4MW11NGdu' },
    { label: 'LinkedIn', handle: 'Aura Cahya Arafahni', href: 'https://www.linkedin.com/in/aura-cahya-arafahni-ab8112323?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
    { label: 'Email', handle: 'fahnicahya21@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=fahnicahya21%40gmail.com' },
  ],
  interests: ['Travelling', 'Hiking', 'Watching Movies'],
  photo: `${import.meta.env.BASE_URL}images/profile/aura_profile.webp`,
  photo1: `${import.meta.env.BASE_URL}images/profile/aura.webp`,
};

export const navigation = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profile' },
  { label: 'Portofolio', to: '/portfolio' },
  { label: 'Kontak', to: '/contact' },
];

export const education = [
  {
    period: '2019 — 2022',
    institution: 'SMK Ananda Mitra Industri Deltamas',
    detail: 'Jurusan Teknik Elektronika Industri',
    description: 'Ketertarikan saya terhadap Bahasa Jepang mulai tumbuh sejak tahun 2019. Memasuki tahun kedua, saya memilih Bahasa Jepang sebagai peminatan. Ketertarikan tersebut membawa saya terpilih sebagai perwakilan sekolah dalam kegiatan Japanese Week (2020). Melalui kegiatan itu, saya berkesempatan belajar bahasa dan budaya Jepang secara langsung bersama mahasiswa Jepang yang diundang ke sekolah.',
  },
  {
    period: '2025 — Sekarang',
    institution: 'STBA JIA',
    detail: 'Sekolah Tinggi Bahasa Asing JIA · Program Studi Sastra Jepang',
    description: 'Melanjutkan pendidikan tinggi pada bidang Sastra Jepang untuk memperdalam pemahaman bahasa, sastra, dan budaya Jepang.',
  },
];

export const experiences = [
  {
    period: '2020',
    role: 'Japanese Week',
    organization: 'Kegiatan yang diselenggarakan oleh sekolah · Perwakilan sekolah',
    description: 'Japanese Week menjadi salah satu pengalaman awal yang menguatkan keinginan saya untuk mendalami sastra dan budaya Jepang. Dalam kegiatan ini, saya berkesempatan mempelajari bahasa dan budaya Jepang secara langsung bersama mahasiswa Jepang yang diundang dari Jepang ke Indonesia. Kegiatan tersebut juga menjadi ruang untuk saling mengenal dan bertukar budaya dari masing-masing negara.',
  },
  {
    period: 'Juli 2023 — 2024',
    role: 'Magang di Jepang · Jisshusei',
    organization: 'Program magang di sebuah perusahaan di Jepang',
    description: 'Pada Juli 2023, saya mendapat kesempatan untuk pertama kali menginjakkan kaki di Jepang melalui program magang (Jisshusei). Pengalaman ini memberi saya kesempatan bekerja secara langsung di sebuah perusahaan besar di Jepang serta mempelajari budaya kerja, kebiasaan, dan cara pandang masyarakat setempat dalam menjalani kehidupan sehari-hari.',
  },
];

export const interestDetails = [
  {
    title: 'Travelling',
    japanese: '旅',
    description: 'Perjalanan memberi saya kesempatan untuk mengenal pengalaman, suasana, dan lingkungan baru. Setiap tempat yang saya kunjungi menghadirkan pembelajaran serta perspektif yang berbeda.',
  },
  {
    title: 'Hiking',
    japanese: '登山',
    description: 'Belakangan ini, hiking menjadi salah satu kegiatan yang menarik bagi saya. Melalui kegiatan ini, saya dapat menikmati keindahan alam sekaligus memperoleh pengalaman dan kenangan berharga.',
  },
  {
    title: 'Watching Movies',
    japanese: '映画',
    description: 'Saya menikmati film Asia, terutama dari Jepang, Korea, Thailand, dan negara lainnya. Melalui film, saya dapat mengenal gambaran kehidupan dan realitas sosial di berbagai negara. Saya juga tertarik mempelajari ungkapan serta istilah bahasa yang digunakan dalam percakapan sehari-hari.',
  },
];

// Contoh struktur portofolio; ganti dengan karya Aura yang sebenarnya.
export const projects = [
  {
    number: '01',
    title: 'Menonton Konser Grup Idol Favorit Secara langsung',
    description: 'Dokumentasi saat menonton konser Treasure di Fukuoka, Jepang',
    image: `${import.meta.env.BASE_URL}images/projects/project-01.JPG`
  },
  {
    number: '02',
    title: 'Bermain bersama warga Lokal.',
    description: 'Dokumentasi saat Bermain dan berbincang bersama anak anak Jepang di taman Osada kota Nakatsu, Prefektur Oita, Jepang.',

    image: `${import.meta.env.BASE_URL}images/projects/project-02.jpg`  },
  {
    number: '03',
    title: 'Hanami (Melihat dan Menikmati keindahan Bunga Sakura).',
    description: 'Dokumentasi saat Piknik di bawah pohon bunga sakura yang sedang bermekaran di taman Osada kota Nakatsu, Prefektur Oita, Jepang.',

    image: `${import.meta.env.BASE_URL}images/projects/project-03.webp`    
  },
];

// Tambahkan penghargaan atau sertifikat nyata Aura di sini ketika datanya tersedia.
export const achievements = [
  {
    title: 'Perwakilan Sambutan Bahasa Jepang',
    issuer: 'Acara Kelulusan SMK Ananda Mitra Industri Deltamas',
    year: '2022',
    description:
      'Terpilih sebagai perwakilan untuk menyampaikan sambutan menggunakan Bahasa Jepang dalam acara kelulusan SMK.'
  },
  {
    title: 'Medali Fun Run 5K',
    issuer: 'Kegiatan Fun Run yang diselenggarakan oleh perusahaan di Indonesia',
    year: '',
    description:
      'Menerima medali sebagai tanda penghargaan atas partisipasi dalam kegiatan Fun Run 5K yang diselenggarakan oleh perusahaan di Indonesia.',
  },
  {
    title: 'Partisipasi Seminar Online Gakushudou',
    issuer: 'Gakushudou',
    year: '2020',
    description:
      'Mengikuti beberapa seminar online yang diselenggarakan oleh Gakushudou sebagai bagian dari pengalaman dan pengembangan wawasan.'
  }
];