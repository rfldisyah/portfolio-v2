import profileImg from '../assets/profile-new.webp';
import profileCutout from '../assets/profile-cutout.webp';
import cvEn from '../assets/CV_Refaldi_Julidinsyah_EN.pdf';
import cvId from '../assets/CV_Refaldi_Julidinsyah_ID.pdf';

export const siteConfig = {
  wordmark: 'refaldi',
  availableToWork: true,
  avatar: profileImg,
  avatarCutout: profileCutout,
  socials: {
    github: 'https://github.com/rfldisyah',
    linkedin: 'https://linkedin.com/in/refaldijulidinsyah',
    instagram: 'https://instagram.com/rfldisyh_',
    email: 'syahrefaldi@gmail.com',
  },
  copy: {
    en: {
      name: 'Refaldi Julidinsyah',
      role: 'Fullstack Developer',
      statusAvailable: 'Available to work',
      cvUrl: cvEn,
      nav: [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'work', label: 'Projects' },
        { id: 'experience', label: 'Experience' },
        { id: 'contact', label: 'Contact' },
      ],
      hero: {
        editorialTagline: 'CODE THAT MOVES WITH YOU.',
        summary:
          'Building high-performance, clean-architected web applications — turning ideas into elegant digital products.',
        downloadCv: 'Download CV',
        myProjects: 'My Projects',
      },
      about: {
        word: 'about',
        paragraphs: [
          'I am a Fullstack Developer focused on building modern web applications. With experience in clean code architecture, I enjoy solving complex problems using React, React Native, Node.js, and Tailwind CSS.',
          'I believe that writing code is not just about making a feature work, but also about craft, readability, and long-term sustainability — aiming for high performance and pixel-perfect implementation in every interface.',
        ],
      },
      stack: {
        label: 'Stack',
        explodedTitle: 'SIPANGAN — Architecture Layers',
      },
      work: {
        word: 'work',
        archiveTitle: 'projects',
        viewAll: 'View All Projects',
        allFilter: 'All',
        viewLabel: 'view',
        backToWork: 'Back to Home',
        backToAllProjects: 'All Projects',
        nextProject: 'Next Project',
        liveDemo: 'Live Demo',
        repository: 'Repository',
      },
      experience: {
        word: 'experience',
      },
      contact: {
        word: 'contact',
        headline: "Let's build something together.",
        sendMessage: 'Send message',
        copied: 'copied',
        form: {
          namePlaceholder: 'Your name',
          emailPlaceholder: 'you@domain.com',
          messagePlaceholder: 'Tell me about your project or opportunity...',
          submit: 'Send',
          sending: 'Sending...',
          successLine1: 'your message arrived safely.',
          successLine2: 'repal will read it. refaldi will reply.',
          errorRequired: 'Please fill in all fields.',
        },
      },
      outro: {
        line1: 'you scrolled all the way here? respect.',
        line2: "contact's just above, don't be shy. i'm shy too.",
        toContact: 'to contact ↑',
        replayIntro: 'replay intro ↺',
        backToTop: 'Back to top',
        rights: 'Refaldi Julidinsyah',
      },
    },
    id: {
      name: 'Refaldi Julidinsyah',
      role: 'Fullstack Developer',
      statusAvailable: 'Siap bekerja',
      cvUrl: cvId,
      nav: [
        { id: 'home', label: 'Beranda' },
        { id: 'about', label: 'Tentang' },
        { id: 'work', label: 'Proyek' },
        { id: 'experience', label: 'Pengalaman' },
        { id: 'contact', label: 'Kontak' },
      ],
      hero: {
        editorialTagline: 'KODE YANG BERGERAK BERSAMAMU.',
        summary:
          'Membangun aplikasi web berarsitektur bersih dan berperforma tinggi — mengubah ide menjadi produk digital yang elegan.',
        downloadCv: 'Unduh CV',
        myProjects: 'Proyek Saya',
      },
      about: {
        word: 'tentang',
        paragraphs: [
          'Saya adalah seorang Fullstack Developer yang berfokus pada pembuatan aplikasi web modern. Dengan pengalaman dalam arsitektur kode bersih, saya senang memecahkan masalah kompleks menggunakan React, React Native, Node.js, dan Tailwind CSS.',
          'Saya percaya menulis kode bukan sekadar membuat fitur berjalan, melainkan tentang kerapian, keterbacaan, dan keberlanjutan jangka panjang — menargetkan performa tinggi di setiap antarmuka.',
        ],
      },
      stack: {
        label: 'Stack',
        explodedTitle: 'SIPANGAN — Lapisan Arsitektur',
      },
      work: {
        word: 'karya',
        archiveTitle: 'proyek',
        viewAll: 'Lihat Semua Proyek',
        allFilter: 'Semua',
        viewLabel: 'lihat',
        backToWork: 'Kembali ke Beranda',
        backToAllProjects: 'Semua Proyek',
        nextProject: 'Proyek Berikutnya',
        liveDemo: 'Demo Langsung',
        repository: 'Repositori',
      },
      experience: {
        word: 'pengalaman',
      },
      contact: {
        word: 'kontak',
        headline: 'Mari bangun sesuatu bersama.',
        sendMessage: 'Kirim pesan',
        copied: 'tersalin',
        form: {
          namePlaceholder: 'Nama Anda',
          emailPlaceholder: 'anda@domain.com',
          messagePlaceholder: 'Ceritakan proyek atau peluang kerja sama...',
          submit: 'Kirim',
          sending: 'Mengirim...',
          successLine1: 'pesanmu telah tiba dengan selamat.',
          successLine2: 'repal akan membacanya. refaldi akan membalasnya.',
          errorRequired: 'Mohon isi semua bidang formulir.',
        },
      },
      outro: {
        line1: 'kamu scroll sampai sini? respect.',
        line2: 'kontaknya di atas, jangan malu-malu. saya juga malu-malu kok.',
        toContact: 'ke kontak ↑',
        replayIntro: 'putar ulang intro ↺',
        backToTop: 'Kembali ke atas',
        rights: 'Refaldi Julidinsyah',
      },
    },
  },
};
