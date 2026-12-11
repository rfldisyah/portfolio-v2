# refaldi.

> *repal? iya, orang yang sama.*

Portfolio pribadi milik **Refaldi Julidinsyah** — dibuat dengan gaya editorial minimalis, animasi halus, sedikit easter egg, dan niat biar tidak membosankan saat di-scroll.

---

## Dibangun Dengan

- **React 19 + Vite** — cepat, ringan, tidak pakai drama
- **Tailwind CSS v4** — styling rapi tanpa harus bertengkar dengan nama class
- **GSAP (`ScrollTrigger`) + Lenis** — biar transisi dan scroll terasa mahal
- **EmailJS** — pesan dari pengunjung langsung mendarat ke inbox (repal yang baca, refaldi yang balas)

---

## Jalankan di Lokal

```bash
npm install
npm run dev
```

Cek lint & build produksi:

```bash
npm run lint
npm run build
```

---

## Atur EmailJS (Opsional, tapi disarankan)

Salin `.env.example` menjadi `.env`, lalu isi kredensial EmailJS kamu (dan pasang juga di environment variable Vercel kalau deploy di sana):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Edit Konten Tanpa Menyentuh UI

Semua teks, proyek, dan data ada di `src/data/`:

| File | Isinya |
| --- | --- |
| `src/data/site.js` | Copywriting (`id` / `en`), bio, kontak, status `availableToWork`, dan file CV |
| `src/data/projects.js` | Daftar proyek, mockup, `featured` (tampil di beranda), dan studi kasus (`/projects/:slug`) |
| `src/data/experience.js` | Riwayat kerja, magang, hackathon, dan pendidikan |
| `src/data/stack.js` | Tech stack dan lapisan arsitektur |

---

*Kalau kamu baca README ini sampai baris terakhir: respect.*
