import './index.css';
import { profile, navigation, education, projects, experiences, interestDetails, achievements } from './data.js';

const root = document.querySelector('#app');
let mobileMenuOpen = false;

// Gambar suasana Jepang digunakan sebagai aksen visual, bukan foto pribadi Aura.
const heroImage = 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=90';

function escapeHTML(value = '') {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
}

function icon(name, size = 16) {
  const paths = {
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7M5 12h14"/>',
    'arrow-down': '<path d="M12 5v14m-7-7 7 7 7-7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.4 6-6 2.4 2.4-6 6-2.4Z"/>',
    graduation: '<path d="m22 10-10-5L2 10l10 5 10-5Z"/><path d="M6 12v5c3.5 3 8.5 3 12 0v-5M22 10v6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'map-pin': '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13-1.2 9 5-3 5 3-1.2-9"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    sparkles: '<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 2l.7 2.3L8 5l-2.3.7L5 8l-.7-2.3L2 5l2.3-.7L5 2Z"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths['arrow-up-right']}</svg>`;
}

function currentPath() {
  const hashPath = window.location.hash.replace(/^#/, '') || '/';
  return hashPath.startsWith('/') ? hashPath : `/${hashPath}`;
}

function eyebrow(text, extra = '') {
  return `<p class="eyebrow ${extra}">${text}</p>`;
}

function pageIntro(label, title, description, index) {
  return `<section class="page-intro"><div class="container-shell"><div class="page-intro-inner"><div>${eyebrow(label)}<h1 class="page-title">${title}</h1>${description ? `<p class="page-intro-description">${description}</p>` : ''}</div><span class="page-index">${index}</span></div></div></section>`;
}

function sectionHeading(label, title, description = '', align = 'left') {
  return `<div class="section-heading ${align === 'center' ? 'text-center' : ''}">${label ? eyebrow(label) : ''}<h2 class="section-title">${title}</h2>${description ? `<p class="section-description ${align === 'center' ? 'mx-auto' : ''}">${description}</p>` : ''}</div>`;
}

function textLink(to, text, light = false) {
  return `<a href="#${to}" class="text-link ${light ? 'text-link-light' : ''}">${text} ${icon('arrow-up-right', 15)}</a>`;
}

function primaryLink(to, text, light = false) {
  return `<a href="#${to}" class="primary-link ${light ? 'primary-link-light' : ''}">${text} ${icon('arrow-right', 16)}</a>`;
}

function navbar(path) {
  const navItems = navigation
    .map((item) => {
      const active = path === item.to || (item.to !== '/' && path.startsWith(item.to));
      return `<a href="#${item.to}" class="nav-link ${active ? 'nav-link-active' : ''}">${item.label}</a>`;
    })
    .join('');
  const mobileItems = navigation
    .map((item) => {
      const active = path === item.to || (item.to !== '/' && path.startsWith(item.to));
      return `<a href="#${item.to}" class="mobile-nav-link ${active ? 'mobile-nav-link-active' : ''}">${item.label}</a>`;
    })
    .join('');
  return `
    <header class="site-header sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(245,240,230,0.92)] backdrop-blur-xl">
      <div class="container-shell flex h-[76px] items-center justify-between">
        <a href="#/" class="brand-lockup" aria-label="Aura Arafahni - Beranda">
          <span class="brand-mark">AA</span><span class="leading-tight"><span class="block font-display text-[19px] font-semibold tracking-[-0.04em] text-[var(--ink)]">Aura Arafahni</span><span class="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Personal Profile</span></span>
        </a>
        <nav class="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">${navItems}</nav>
        <a href="#/contact" class="header-cta hidden items-center gap-2 md:inline-flex">Hubungi saya ${icon('arrow-up-right', 15)}</a>
        <button id="mobile-menu-toggle" type="button" class="icon-button md:hidden" aria-label="${mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}" aria-expanded="${mobileMenuOpen}">${icon(mobileMenuOpen ? 'close' : 'menu', 21)}</button>
      </div>
      ${mobileMenuOpen ? `<nav class="mobile-menu md:hidden" aria-label="Navigasi mobile">${mobileItems}<a href="#/contact" class="mobile-contact-link">Hubungi saya ${icon('arrow-up-right', 15)}</a></nav>` : ''}
    </header>`;
}

function footer() {
  const footerLinks = navigation.map((item) => `<a href="#${item.to}" class="footer-link">${item.label}</a>`).join('');
  return `
    <footer class="footer-wrap"><div class="container-shell">
      <div class="footer-top grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div class="max-w-sm"><a href="#/" class="brand-lockup mb-5 inline-flex"><span class="brand-mark border-white/30 text-[#e9c4a9]">AA</span><span class="leading-tight"><span class="block font-display text-[20px] font-semibold tracking-[-0.04em] text-white">Aura Arafahni</span><span class="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-white/50">Personal Profile</span></span></a><p class="max-w-xs text-sm leading-7 text-white/65">Profil personal yang memperkenalkan latar belakang, pendidikan, minat, dan karya.</p></div>
        <div><p class="footer-label">Jelajahi</p><div class="mt-4 flex flex-col gap-3">${footerLinks}</div></div>
        <div><p class="footer-label">Informasi</p><p class="mt-4 text-sm leading-7 text-white/65">${escapeHTML(profile.nickname)}<br/>Mahasiswa ${escapeHTML(profile.major)}<br/>${escapeHTML(profile.university)}</p><p class="mt-5 font-jp text-sm tracking-widest text-[#d7ad91]">プロフィール</p></div>
      </div>
      <div class="footer-bottom flex flex-col gap-3 border-t border-white/15 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between"><span>© ${new Date().getFullYear()} Aura Arafahni. Personal Profile.</span><span>学び続ける · Terus belajar</span></div>
    </div></footer>`;
}

function homePage() {
  const interestPreview = profile.interests
    .slice(0, 3)
    .map((interest) => `<span class="interest-pill">${escapeHTML(interest)}</span>`)
    .join('');
  return `
    <section class="hero-section"><div class="container-shell hero-grid">
      <div class="hero-copy"><div class="hero-kicker"><span class="hero-kicker-dot"></span> PERSONAL PROFILE · AURA ARAFAHNI </div>
        <h1 class="hero-title">Ruang Cerita Menyusuri <span>Bahasa dan Budaya Jepang </span> Bersama <em>Aura</em>.</h1>
        <p class="hero-description">Dokumentasi jejak langkah, pengalaman belajar, dan cerita-cerita kecil yang saya bawa pulang dari Negeri Sakura. </p>
        <div class="mt-8 flex flex-wrap items-center gap-3">${primaryLink('/profile', 'Lihat profil')}<a href="#/portfolio" class="secondary-link">Lihat portofolio ${icon('arrow-up-right', 15)}</a></div>
        <div class="hero-meta mt-12"><div><span class="hero-meta-label">UNIVERSITAS</span><span class="hero-meta-value">${escapeHTML(profile.university)}</span></div><div><span class="hero-meta-label">PROGRAM STUDI</span><span class="hero-meta-value">${escapeHTML(profile.major)}</span></div><div><span class="hero-meta-label">Mulai Belajar</span><span class="hero-meta-value">${escapeHTML(profile.enrollment)}</span></div></div>
      </div>
      <div class="hero-visual"><div class="hero-photo-frame"><img src="${heroImage}" alt="Arsitektur dan suasana kota di Jepang sebagai aksen visual profil" class="hero-photo"/><div class="hero-photo-overlay"></div><div class="photo-stamp"><span class="font-jp text-2xl">AA</span><span>PROFILE</span><span>STBA JIA · ${escapeHTML(profile.enrollment)}</span></div><div class="photo-caption"><span class="font-jp text-sm">プロフィール</span><span>PERSONAL PROFILE</span></div></div><div class="hero-note-card"><span class="font-jp text-xl text-[var(--accent)]">はじめまして</span><p>Senang berkenalan. Mari mengenal saya lebih dekat.</p><span class="note-line"></span></div><span class="hero-orbit-text">EDUCATION · INTERESTS · WORKS</span></div>
    </div><div class="hero-bottom container-shell"><span>SCROLL TO EXPLORE</span>${icon('arrow-down', 15)}<span class="hero-bottom-line"></span></div></section>

    <section class="intro-section section-pad"><div class="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-start"><div class="intro-side">${eyebrow('01 / TENTANG SAYA')}<div class="intro-jp font-jp">私について</div><p class="mt-3 max-w-[220px] text-xs uppercase leading-6 tracking-[0.15em] text-[var(--muted)]">Profil, pendidikan, minat, dan karya.</p></div><div><h2 class="intro-statement">“Setiap pengalaman adalah bagian dari proses untuk <em>mengenal diri</em> dan mengembangkan potensi.”</h2><div class="mt-8 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-end sm:justify-between"><p class="max-w-lg text-sm leading-7 text-[var(--muted)]">Setiap pengalaman, kegiatan, dan karya menjadi bagian dari proses belajar serta cara saya mengenal bahasa dan budaya Jepang lebih dekat.</p>${textLink('/profile', 'Kenali Aura lebih dekat')}</div></div></div></section>

    <section class="explore-section section-pad"><div class="container-shell"><div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">${sectionHeading('02 / PROFILE OVERVIEW', 'Ruang Bercerita untuk lebih mengenal  <em>Aura.</em>', 'Bagian bagian yang merangkum Siapa dan Perjalanan tentang saya dan Jepang yang ingin saya ceritakan.')}<span class="hidden pb-2 font-jp text-4xl text-[var(--accent-soft)] md:block">プロフィール</span></div>
      <div class="explore-grid mt-12">
        <a href="#/profile" class="explore-card explore-card-large group"><div class="explore-card-number">01 <span>PERSONAL PROFILE</span></div><div class="explore-card-content"><span class="explore-icon">${icon('compass', 20)}</span><h3>Tentang <em>Aura.</em></h3><p>Mengenal identitas, latar belakang, pendidikan, pengalaman, dan media sosial.</p><span class="explore-card-link">Lihat profil ${icon('arrow-up-right', 16)}</span></div><img src="${heroImage}" alt="Arsitektur Jepang" loading="lazy"/></a>
        <a href="#/profile" class="explore-card group"><div class="explore-card-number">02 <span>INTERESTS & ACTIVITIES</span></div><div class="explore-card-content"><span class="explore-icon">${icon('sparkles', 20)}</span><h3>Minat & <em>aktivitas.</em></h3><p>Hal-hal yang disukai dan bidang yang ingin terus dikembangkan.</p><span class="explore-card-link">Lihat minat ${icon('arrow-up-right', 16)}</span></div></a>
        <a href="#/portfolio" class="explore-card explore-card-interests group"><div class="explore-card-number">03 <span>SELECTED WORKS</span></div><div class="explore-card-content"><span class="explore-icon">${icon('graduation', 20)}</span><h3>Cerita & <em>pencapaian.</em></h3><p>Pengalaman, Penghargaan, dan Sertifikat.</p><span class="explore-card-link">Lihat portofolio ${icon('arrow-up-right', 16)}</span></div><span class="interest-watermark font-jp">自己</span></a>
      </div></div></section>


    <section class="closing-section"><div class="container-shell closing-inner"><div>${eyebrow('PERSONAL PROFILE', 'text-[#e4bda3]')}<h2 class="closing-title">Kenali saya<br/>lebih <em>dekat.</em></h2><p class="mt-5 max-w-md text-sm leading-7 text-white/65">Terima kasih telah mengunjungi profil saya. Silakan lihat informasi, karya, atau hubungi saya melalui halaman kontak.</p></div><a href="#/contact" class="closing-cta">Hubungi saya ${icon('arrow-up-right', 17)}</a><span class="closing-jp font-jp">プロフィール</span></div></section>`;
}

function profilePage() {
  const socialRows = profile.socialLinks
    .map((item, index) => {
      const socialIcon = index === 0 ? 'instagram' : index === 1 ? 'linkedin' : 'mail';
      const action = item.href ? `<a href="${escapeHTML(item.href)}" target="_blank" rel="noreferrer" aria-label="Buka ${escapeHTML(item.label)}">${icon('arrow-up-right', 17)}</a>` : '<span class="social-edit-label">isi tautan</span>';
      return `<div class="social-item"><span class="social-icon">${icon(socialIcon, 18)}</span><div class="min-w-0 flex-1"><strong>${escapeHTML(item.label)}</strong><span>${escapeHTML(item.handle)}</span></div>${action}</div>`;
    })
    .join('');

  const educationContent = `<div class="timeline-list">${education.map((item) => `<div class="timeline-item"><div class="timeline-icon">${icon('graduation', 19)}</div><div><span class="timeline-year">${escapeHTML(item.period)}</span><h3>${escapeHTML(item.institution)}</h3><p class="timeline-subtitle">${escapeHTML(item.detail)}</p><p class="timeline-detail">${escapeHTML(item.description)}</p></div></div>`).join('')}</div>`;

  const experienceContent = `<div class="timeline-list">${experiences.map((item) => `<div class="timeline-item"><div class="timeline-icon">${icon('briefcase', 19)}</div><div><span class="timeline-year">${escapeHTML(item.period)}</span><h3>${escapeHTML(item.role)}</h3><p class="timeline-subtitle">${escapeHTML(item.organization)}</p><p class="timeline-detail">${escapeHTML(item.description)}</p></div></div>`).join('')}</div>`;

  const interestCards = interestDetails
    .map(
      (item, index) =>
        `<article class="hobby-card"><span class="hobby-index">0${index + 1}</span><span class="hobby-jp font-jp">${escapeHTML(item.japanese)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></article>`,
    )
    .join('');

  return `${pageIntro('02 / PERSONAL PROFILE', 'Tentang <em>Saya.</em>', 'Perkenalan tentang identitas, pendidikan, pengalaman, dan hal-hal yang saya minati.', '02—04')}
    <section class="container-shell section-pad pt-14"><div class="about-profile-grid"><div class="profile-visual-card"><div class="profile-image-placeholder">
  <img
    src="${profile.photo}"
    alt="Foto profil Aura Cahya Arafahni"
    class="profile-photo"
    loading="lazy"
  />
  <span class="profile-jp font-jp">私について</span>
</div><div class="profile-photo-note"><span class="font-jp text-xl text-[var(--accent)]">はじめまして</span><span>Senang berkenalan denganmu.</span></div><span class="profile-index">PERSONAL PROFILE · 001</span></div><div class="about-copy">${eyebrow('こんにちは · SALAM KENAL')}<h2 class="about-name">${escapeHTML(profile.name)}</h2><p class="about-role">Mahasiswa ${escapeHTML(profile.major)} <span>·</span> ${escapeHTML(profile.university)}</p><p class="about-body">${escapeHTML(profile.intro)}</p><p class="about-body">${escapeHTML(profile.intro1)}</p><div class="about-facts"><div><span>NAMA PANGGILAN</span><strong>${escapeHTML(profile.nickname)}</strong></div><div><span>UNIVERSITAS</span><strong>${escapeHTML(profile.university)}</strong></div><div><span>PROGRAM STUDI</span><strong>${escapeHTML(profile.major)}</strong></div><div><span>TAHUN MASUK</span><strong>${escapeHTML(profile.enrollment)}</strong></div></div></div></div></section>
    <section class="about-education-section section-pad"><div class="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">${sectionHeading('01 / EDUCATION', 'Perjalanan <em>akademik.</em>', 'Riwayat pendidikan dan awal ketertarikan saya pada bahasa serta budaya Jepang.')}<div>${educationContent}</div></div></section>
    <section class="container-shell section-pad"><div class="about-two-col"><div>${sectionHeading('02 / EXPERIENCE', 'Pengalaman & <em>aktivitas.</em>', 'Pengalaman yang memberi kesempatan untuk belajar, berinteraksi, dan mengenal lingkungan baru.')}${experienceContent}</div><div>${sectionHeading('03 / SOCIAL MEDIA', 'Temukan saya <em>di sini.</em>', 'Kanal publik untuk terhubung dan mengenal aktivitas saya.')}<div class="social-list mt-8">${socialRows}</div></div></div></section>
    <section class="hobbies-section section-pad"><div class="container-shell">${sectionHeading('04 / INTERESTS & HOBBIES', 'Minat dan <em>ketertarikan.</em>', 'Hal yang menarik untuk dilakukan bagi saya.')}<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${interestCards}</div></div></section>
    <section class="container-shell about-quote-wrap"><div class="about-quote"><span class="quote-mark">“</span><p>Setiap pengalaman memberi kesempatan untuk belajar, berkembang, dan mengenal potensi diri.</p><span class="quote-credit">PERSONAL PROFILE · AURA ARAFAHNI</span></div></section>`;
}

function portfolioPage() {
  return `${pageIntro('03 / SELECTED WORKS', 'Cerita dan <em>pencapaian.</em>', 'Beberapa pencapaian yang di dapat sebagai langkah kecil dalam pengalaman dan perjalanan yang dilalui.', '03—04')}
    <section class="container-shell section-pad pt-14"><div class="portfolio-intro-row"><div>${eyebrow('•	Moment of Story  · 01')}<h2 class="section-title">Pengalaman yang berkesan  <em>selama Hidup</em></h2></div></div>
      <div class="portfolio-projects mt-12">${projects.map((project) => `<article class="project-card"><div class="project-image-wrap"><img src="${project.image}" alt="${escapeHTML(project.title)}" loading="lazy"/><span class="project-number">${escapeHTML(project.number)}</span></div><div class="project-info"><div class="flex items-center justify-between gap-3"><span class="project-category">${escapeHTML(project.category)}</span><span class="project-year">${escapeHTML(project.year)}</span></div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p></div></article>`).join('')}</div>
      </section>
    <section class="achievement-section section-pad"><div class="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div>${sectionHeading('02 / RECOGNITION', 'Penghargaan & <em>sertifikat.</em>', 'Pencapaian, sertifikat kompetensi, partisipasi seminar, atau penghargaan.')}<div class="mt-8 flex items-center gap-3 text-sm text-[var(--muted)]">${icon('award', 18)} Arsip pencapaian pribadi</div></div>${
      achievements.length
        ? `<div class="achievement-list">${achievements
            .map(
              (item) => `
  <article class="achievement-item">
    <span class="achievement-icon">
      ${icon('award', 19)}
    </span>

    <div class="achievement-content">
      <h3>${escapeHTML(item.title)}</h3>

      <p class="achievement-meta">
        ${escapeHTML(item.issuer)}
        ${item.year ? ` · ${escapeHTML(item.year)}` : ''}
      </p>

      <p class="achievement-description">
        ${escapeHTML(item.description || '')}
      </p>

      ${
        item.image
          ? `
        <a
          href="${escapeHTML(item.image)}"
          target="_blank"
          rel="noopener noreferrer"
          class="achievement-image-link"
        >
          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.title)}"
            loading="lazy"
          />
        </a>
      `
          : ''
      }
    </div>
  </article>
`,
            )
            .join('')}</div>`
        : `<div class="achievement-empty"><div class="achievement-empty-icon">${icon('folder', 25)}</div>${eyebrow('ACHIEVEMENT PROFILE')}<h3>Setiap pencapaian punya tempatnya.</h3><p>Belum ada penghargaan yang ditambahkan. Masukkan nama penghargaan atau sertifikat, penyelenggara, tahun, dan bukti dokumennya setelah data tersedia.</p><span class="achievement-empty-foot">${icon('sparkles', 15)} Lengkapi dengan pencapaian yang benar-benar dimiliki.</span></div>`
    }</div></section>
    <section class="container-shell section-pad"><div class="portfolio-callout"><div><span class="font-jp text-2xl text-[#dfb49b]">これから</span><h2>Terus belajar dan<br/><em>mengembangkan diri.</em></h2><p>Terima kasih telah melihat karya dan pencapaian saya.</p></div><a href="#/contact" class="closing-cta">Hubungi saya ${icon('arrow-up-right', 17)}</a></div></section>`;
}

function contactPage() {
  const instagram = profile.socialLinks[0];
  const linkedin = profile.socialLinks[1];
  const socials = `${instagram?.href ? `<a href="${escapeHTML(instagram.href)}" target="_blank" rel="noreferrer" aria-label="Instagram">${icon('instagram', 17)}</a>` : `<span class="contact-social-disabled" aria-label="Instagram belum diatur">${icon('instagram', 17)}</span>`}${linkedin?.href ? `<a href="${escapeHTML(linkedin.href)}" target="_blank" rel="noreferrer" aria-label="LinkedIn">${icon('linkedin', 17)}</a>` : `<span class="contact-social-disabled" aria-label="LinkedIn belum diatur">${icon('linkedin', 17)}</span>`}`;
  return `${pageIntro('04 / GET IN TOUCH', 'Mari saling <em>terhubung.</em>', 'Untuk pertanyaan, kolaborasi, atau informasi lebih lanjut, silakan hubungi saya melalui kanal yang tersedia.', '04—04')}
    <section class="container-shell section-pad pt-14"><div class="contact-grid"><div class="contact-copy">${eyebrow('CONTACT INFORMATION')}<h2 class="contact-title">Mari mulai <em>percakapan.</em></h2><p class="contact-description">Saya terbuka untuk terhubung, bertukar informasi, dan berdiskusi mengenai kegiatan akademik maupun kolaborasi.</p><div class="contact-details"><div class="contact-detail"><span class="contact-detail-icon">${icon('mail', 18)}</span><div><span>EMAIL</span><strong>${escapeHTML(profile.email)}</strong></div></div><div class="contact-detail"><span class="contact-detail-icon">${icon('map-pin', 18)}</span><div><span>LOKASI</span><strong>${escapeHTML(profile.location)}</strong></div></div></div><div class="contact-socials"><span>FIND ME ONLINE</span><div>${socials}</div></div><span class="contact-decoration font-jp">よろしくお願いします</span></div>
      <div class="contact-form-card"><div class="contact-form-heading"><span class="font-jp text-xl text-[var(--accent)]">お問い合わせ</span><span>CONTACT FORM</span></div><form id="contact-form" class="contact-form"><label>Nama lengkap<input name="name" placeholder="Nama kamu" required/></label><label>Subjek<input name="subject" placeholder="Tujuan menghubungi" required/></label><label>Pesan<textarea name="message" rows="5" placeholder="Tuliskan pesan kamu..." required></textarea></label><button type="submit" class="submit-button">Siapkan pesan ${icon('send', 15)}</button><p id="form-notice" class="form-notice hidden"></p><p class="form-disclaimer">Formulir ini menggunakan aplikasi email perangkat atau menyalin pesan. Tidak ada data yang dikirim ke server.</p></form></div></div></section>
    <section class="contact-bottom"><div class="container-shell contact-bottom-inner"><span class="font-jp text-2xl">ありがとうございます</span><p>Terima kasih telah mengunjungi profil saya.</p><span>AURA ARAFAHNI · PERSONAL PROFILE</span></div></section>`;
}

function notFoundPage() {
  return `<div class="container-shell py-28 text-center">${eyebrow('404 · PAGE NOT FOUND')}<h1 class="page-title mt-3">Halaman tidak ditemukan.</h1><p class="section-description mx-auto mt-4">Sepertinya halaman yang kamu cari belum tersedia.</p><a href="#/" class="primary-link mx-auto mt-8 inline-flex">Kembali ke beranda ${icon('arrow-right', 16)}</a></div>`;
}

function render() {
  const path = currentPath();
  mobileMenuOpen = false;
  let content;
  if (path === '/' || path === '') content = homePage();
  else if (path === '/profile') content = profilePage();
  else if (path === '/portfolio') content = portfolioPage();
  else if (path === '/contact') content = contactPage();
  else content = notFoundPage();

  root.innerHTML = `${navbar(path)}<main>${content}</main>${footer()}`;
  const pageName = path === '/' ? 'Beranda' : navigation.find((item) => item.to === path)?.label || 'Personal Profile';
  document.title = `${pageName} — ${profile.name}`;
  window.scrollTo({ top: 0, behavior: 'instant' });
  attachPageEvents(path);
}

function attachPageEvents(path) {
  const menuButton = document.querySelector('#mobile-menu-toggle');
  menuButton?.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    const header = document.querySelector('.site-header');
    const nav = header?.querySelector('.mobile-menu');
    if (nav) nav.remove();
    else if (mobileMenuOpen) {
      const menu = document.createElement('nav');
      menu.className = 'mobile-menu md:hidden';
      menu.setAttribute('aria-label', 'Navigasi mobile');
      menu.innerHTML = `${navigation.map((item) => `<a href="#${item.to}" class="mobile-nav-link ${currentPath() === item.to ? 'mobile-nav-link-active' : ''}">${item.label}</a>`).join('')}<a href="#/contact" class="mobile-contact-link">Hubungi saya ${icon('arrow-up-right', 15)}</a>`;
      header.append(menu);
    }
    menuButton.setAttribute('aria-expanded', String(mobileMenuOpen));
    menuButton.setAttribute('aria-label', mobileMenuOpen ? 'Tutup menu' : 'Buka menu');
    menuButton.innerHTML = icon(mobileMenuOpen ? 'close' : 'menu', 21);
  });

  if (path === '/contact') {
    document.querySelector('#contact-form')?.addEventListener('submit', handleContactSubmit);
  }
}

function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  // Email tujuan Aura
  const recipient = 'fahnicahya21@gmail.com';

  const name = formData.get('name');
  const subject = formData.get('subject');
  const message = formData.get('message');

  const body = `
Nama: ${name}


Pesan:
${message}
  `.trim();

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: recipient,
    su: subject,
    body: body,
  });

  const gmailURL = `https://mail.google.com/mail/?${params.toString()}`;

  window.open(gmailURL, '_blank');
}

window.addEventListener('hashchange', render);
render();
