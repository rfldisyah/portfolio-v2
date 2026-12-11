import TextLink from '../components/ui/TextLink';

export default function NotFoundPage({ lang = 'en' }) {
  return (
    <main
      id="main-content"
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-[var(--grid-gutter)] text-center"
    >
      <div className="display-xl text-[var(--ink)]">404</div>
      <p className="text-body-editorial mt-6 max-w-[38ch] text-[var(--ink-muted)]">
        {lang === 'id'
          ? 'nyasar ya? halaman ini belum saya bikin (atau emang ga ada).'
          : "lost? i haven't built this page (or it never existed)."}
      </p>
      <TextLink to="/" className="text-meta-mono mt-6 text-[11px]">
        ← {lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
      </TextLink>
    </main>
  );
}
