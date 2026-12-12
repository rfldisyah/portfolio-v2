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
      en: 'Frontend Developer',
      id: 'Frontend Developer',
    },
    stack: ['React', 'Tailwind CSS', 'MySQL', 'Framer Motion', 'React Leaflet'],
    summary: {
      en: 'An intelligent spatial and AI-based analytics platform designed to monitor price stability, map supply chains, and project food commodity security in real-time. Built within a 6-member cross-functional team.',
      id: 'Platform analitik cerdas berbasis spasial dan AI untuk memantau stabilitas harga, memetakan rantai pasok, serta memproyeksikan ketahanan komoditas pangan secara real-time bersama 6 anggota tim.',
    },
    narrative: {
      en: {
        problem: 'TODO(content): Detail the regional food price volatility and fragmented supply-chain monitoring problem addressed by SIPANGAN.',
        solution: 'Built an interactive geo-spatial dashboard with React Leaflet, real-time commodity charts, and AI forecast integration.',
        result: 'TODO(content): Add measurable impact or deployment outcome.',
      },
      id: {
        problem: 'TODO(content): Jelaskan detail masalah fluktuasi harga pangan dan pemantauan rantai pasok yang diselesaikan oleh SIPANGAN.',
        solution: 'Membangun dashboard geo-spasial interaktif dengan React Leaflet, grafik komoditas real-time, dan integrasi proyeksi AI.',
        result: 'TODO(content): Tambahkan metrik hasil atau pencapaian proyek.',
      },
    },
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
        problem: 'TODO(content): Describe the user need for structured emotional reflection and accessible mood tracking.',
        solution: 'Designed and built the frontend interface with Laravel Blade and integrated AI mood analysis workflows.',
        result: 'TODO(content): Add adoption or academic showcase results.',
      },
      id: {
        problem: 'TODO(content): Jelaskan kebutuhan pengguna terhadap refleksi emosional dan pelacakan suasana hati yang terstruktur.',
        solution: 'Merancang dan membangun antarmuka dengan Laravel Blade serta alur integrasi analisis suasana hati berbasis AI.',
        result: 'TODO(content): Tambahkan hasil penggunaan atau publikasi proyek.',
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
