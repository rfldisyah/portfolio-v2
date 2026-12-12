import mockupSipangan from '../assets/mockup/mockup-sipangan.webp';
import mockupVibesense from '../assets/mockup/mockup-vibesense.webp';
import mockupLaz from '../assets/mockup/mockup-laz-amanah-madani.webp';

export const projects = [
  {
    slug: 'sipangan',
    index: '01',
    title: {
      en: 'SIPANGAN — Food Security Information System',
      id: 'SIPANGAN — Sistem Informasi Ketahanan Pangan',
    },
    shortTitle: 'SIPANGAN',
    category: 'Web App',
    year: '2025',
    role: {
      en: 'Frontend & UI/UX Developer',
      id: 'Frontend & UI/UX Developer',
    },
    stack: ['React', 'Tailwind CSS', 'MySQL', 'Framer Motion', 'React Leaflet'],
    summary: {
      en: 'An intelligent spatial and AI-based analytics platform designed to monitor price stability, map supply chains, and project food commodity security in real-time across East Java. Built within a 6-member cross-functional team.',
      id: 'Platform analitik cerdas berbasis spasial dan AI yang dirancang untuk memantau stabilitas harga, memetakan rantai pasok, dan memproyeksikan ketahanan komoditas pangan secara real-time di Jawa Timur bersama 6 anggota tim.',
    },
    narrative: {
      en: {
        problem: 'Extreme food price fluctuations, supply chain imbalances, and price information asymmetry made early detection of staple commodity spikes and shortages difficult across East Java.',
        solution: 'Designed the UI/UX and built the frontend with React, Tailwind CSS, React Leaflet, and Framer Motion — featuring dynamic choropleth maps across 38 East Java regencies/cities, AI next-month price forecasts, and an automated Early Warning System (Safe, Alert, Crisis).',
        result: 'Delivered a live, real-time food security intelligence hub supporting instant regional anomaly detection and data-driven policy intervention across 38 regencies/cities in East Java.',
      },
      id: {
        problem: 'Fluktuasi harga pangan ekstrem, ketimpangan rantai pasok, dan asimetri informasi harga di wilayah Jawa Timur menyulitkan deteksi dini gejolak komoditas pokok sebelum berdampak luas ke masyarakat.',
        solution: 'Merancang UI/UX dan membangun frontend dengan React, Tailwind CSS, React Leaflet, dan Framer Motion — menghadirkan peta choropleth dinamis 38 kabupaten/kota di Jawa Timur, prediksi harga AI bulan berikutnya, serta Early Warning System (Aman, Waspada, Krisis).',
        result: 'Menghasilkan platform analitik pangan real-time yang aktif digunakan untuk mendeteksi anomali harga pasar, memetakan surplus-defisit pasokan, dan mendukung intervensi kebijakan di 38 kabupaten/kota Jawa Timur.',
      },
    },
    team: [
      {
        name: 'Refaldi Julidinsyah',
        role: 'Fullstack & UI/UX',
        org: 'Universitas Lancang Kuning',
      },
      {
        name: 'Labib Abdullah',
        role: 'Fullstack Developer',
        org: 'Universitas Lancang Kuning',
      },
      {
        name: 'Shofia Ariska',
        role: 'Data Scientist',
        org: 'UIN Sultan Syarif Kasim',
      },
      {
        name: 'Meila Anriana',
        role: 'Data Scientist',
        org: 'UIN Sultan Syarif Kasim',
      },
      {
        name: 'Louis Claudio',
        role: 'AI Engineer',
        org: 'Universitas Sumatera Utara',
      },
      {
        name: 'I Putu Reynanda Putra Dynatha',
        role: 'AI Engineer',
        org: 'Universitas Mataram',
      },
    ],
    cover: mockupSipangan,
    images: [mockupSipangan],
    liveUrl: 'https://sipangan-smart.vercel.app/',
    repoUrl: 'https://github.com/panen-predict-hub/FE-SIPANGAN',
    featured: true,
    slabColor: '#D2762F', // terracotta
  },
  {
    slug: 'vibesense-ai',
    index: '02',
    title: {
      en: 'VibeSense AI — Empathy Digital Diary',
      id: 'VibeSense AI — Diary Digital Berbasis Empati AI',
    },
    shortTitle: 'VibeSense AI',
    category: 'Web App',
    year: '2025',
    role: {
      en: 'Frontend & UI/UX',
      id: 'Frontend & UI/UX',
    },
    stack: ['Laravel', 'PHP Blade', 'MySQL', 'Laravel Breeze', 'AI Integration'],
    summary: {
      en: 'An interactive digital journaling platform leveraging AI to summarize daily logs, analyze emotional metrics (mood tracker), and provide tailored self-reflections.',
      id: 'Platform jurnal digital interaktif dengan integrasi AI untuk merangkum catatan harian, menganalisis suasana hati (mood tracker), dan memberikan refleksi personal.',
    },
    narrative: {
      en: {
        problem: 'Many users struggle to reflect on daily emotions consistently or identify recurring habit patterns without a safe, private space to write freely.',
        solution: 'Designed and built the Laravel Blade frontend with encrypted private journaling, AI Mood Analyzer, AI Daily Reflection insights, and AI Habit Understanding for personalized self-development recommendations.',
        result: 'Deployed on Fasilkom Unilak hosting (vibessenseai-fasilkom.unilak.ac.id) as an accessible, privacy-first digital empathy diary for daily emotional tracking and habit reflection.',
      },
      id: {
        problem: 'Banyak pengguna kesulitan melakukan refleksi emosional secara konsisten maupun mengenali pola kebiasaan harian tanpa ruang menulis yang aman, privat, dan terstruktur.',
        solution: 'Merancang dan membangun antarmuka Laravel Blade dengan cerita terenkripsi yang privat, AI Mood Analyzer, AI Daily Reflection, serta AI Habit Understanding untuk rekomendasi pengembangan diri.',
        result: 'Berhasil dipublikasikan di domain Fasilkom Unilak (vibessenseai-fasilkom.unilak.ac.id) sebagai diary digital berbasis empati yang menjaga privasi cerita sekaligus membantu melacak suasana hati harian.',
      },
    },
    cover: mockupVibesense,
    images: [mockupVibesense],
    liveUrl: 'https://vibessenseai-fasilkom.unilak.ac.id/',
    repoUrl: 'https://github.com/LabibAbdullah1/VibesenseAi',
    featured: true,
    slabColor: '#8FA6B8', // slate blue
  },
  {
    slug: 'laz-amanah-madani',
    index: '03',
    title: {
      en: 'LAZ Amanah Madani — Zakat, Infaq & Waqf Platform',
      id: 'LAZ Amanah Madani — Platform Zakat, Infak & Wakaf',
    },
    shortTitle: 'LAZ Amanah Madani',
    category: 'Web App',
    year: '2026',
    role: {
      en: 'Fullstack Developer',
      id: 'Fullstack Developer',
    },
    stack: ['Laravel', 'Inertia.js', 'React', 'TypeScript', 'Tailwind CSS', 'MySQL', 'PWA', 'GSAP'],
    summary: {
      en: 'A transparent zakat, infaq, and waqf management web platform and PWA for Lembaga Amil Zakat Amanah Madani Pekanbaru, featuring real-time fund summaries, segregated sharia accounts, and a staff portal.',
      id: 'Platform web dan PWA pengelolaan zakat, infak, dan wakaf untuk Lembaga Amil Zakat Amanah Madani Kota Pekanbaru, lengkap dengan ringkasan kas real-time, rekening terpisah akad syariah, dan portal staf.',
    },
    narrative: {
      en: {
        problem: 'Donors needed clear, real-time visibility into zakat collection, amil allocation limits, and distribution across the 8 verified Asnaf categories.',
        solution: 'Built a fullstack Laravel + Inertia + React TypeScript PWA with real-time fund transparency cards, sharia-compliant segregated ledger flows, smooth GSAP/Lenis motion, and a dedicated staff portal.',
        result: 'Deployed as an installable web app supporting dark mode, responsive mobile access, and transparent fund tracking for Pekanbaru donors.',
      },
      id: {
        problem: 'Masyarakat dan donatur membutuhkan transparansi real-time atas penghimpunan zakat, batas maksimal hak Amil 12,5%, serta penyaluran ke 8 golongan Asnaf terverifikasi.',
        solution: 'Membangun aplikasi web dan PWA menggunakan Laravel, Inertia.js, React TypeScript, dan MySQL dengan kartu ringkasan kas real-time, alur akad terpisah syariah, animasi halus GSAP/Lenis, serta portal staf.',
        result: 'Berhasil di-deploy sebagai aplikasi web yang dapat dipasang (PWA), mendukung mode gelap/terang, dan memudahkan transparansi dana lembaga.',
      },
    },
    cover: mockupLaz,
    images: [mockupLaz],
    liveUrl: 'https://2455201084.fasilkom-unilak.my.id/',
    repoUrl: 'https://github.com/rfldisyah/laz-amanah-madani',
    featured: true,
    slabColor: '#1B3B2E', // deep emerald
  },
  {
    slug: 'cafe-solter',
    index: '04',
    title: {
      en: 'Cafe Solter — POS & Landing Page',
      id: 'Cafe Solter — Point of Sales & Landing Page',
    },
    shortTitle: 'Cafe Solter',
    category: 'Web App',
    year: '2024',
    role: {
      en: 'Web Developer',
      id: 'Web Developer',
    },
    stack: ['Web Tech', 'Database Management'],
    summary: {
      en: 'A web-based solution for café operational management, streamlining menu ordering, transaction logging, and serving as the interactive brand landing page.',
      id: 'Aplikasi web untuk manajemen operasional kafe, mempermudah pemesanan menu, pencatatan transaksi, sekaligus profil interaktif Cafe Solter.',
    },
    narrative: {
      en: {
        problem: 'TODO(content): Add problem statement for Cafe Solter.',
        solution: 'Combined an interactive café storefront with a lightweight transaction and order-logging workflow.',
        result: 'TODO(content): Add outcome details.',
      },
      id: {
        problem: 'TODO(content): Tambahkan latar belakang masalah Cafe Solter.',
        solution: 'Menggabungkan profil kafe interaktif dengan sistem pencatatan pesanan dan transaksi.',
        result: 'TODO(content): Tambahkan detail hasil.',
      },
    },
    cover: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=800&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=800&fit=crop&q=80'],
    liveUrl: null,
    repoUrl: null,
    featured: false,
    slabColor: '#E9EAEC', // pearl
  },
  {
    slug: 'task-management',
    index: '05',
    title: {
      en: 'Task Management Application',
      id: 'Aplikasi Manajemen Tugas',
    },
    shortTitle: 'Task Manager',
    category: 'Web App',
    year: '2024',
    role: {
      en: 'Fullstack Developer',
      id: 'Fullstack Developer',
    },
    stack: ['JavaScript', 'Tailwind CSS', 'Local Storage'],
    summary: {
      en: 'A personal and collaborative task management system that helps users note down, schedule, and monitor work progress efficiently.',
      id: 'Sistem manajemen tugas personal dan kolaboratif untuk mencatat, menjadwalkan, dan melacak progres pekerjaan secara efisien.',
    },
    narrative: {
      en: {
        problem: 'TODO(content): Add problem statement for Task Management Application.',
        solution: 'Implemented fast client-side task scheduling and persistent local state with a clean Tailwind CSS interface.',
        result: 'TODO(content): Add outcome details.',
      },
      id: {
        problem: 'TODO(content): Tambahkan latar belakang masalah Aplikasi Manajemen Tugas.',
        solution: 'Mengimplementasikan penjadwalan tugas yang cepat dan penyimpanan persisten dengan antarmuka Tailwind CSS.',
        result: 'TODO(content): Tambahkan detail hasil.',
      },
    },
    cover: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?w=1200&h=800&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?w=1200&h=800&fit=crop&q=80'],
    liveUrl: null,
    repoUrl: null,
    featured: false,
    slabColor: '#2B3330', // graphite
  },
];
