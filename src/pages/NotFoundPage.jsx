import TextLink from '../components/ui/TextLink';

export default function NotFoundPage({ lang = 'en' }) {
  return (
    <main
      id="main-content"
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-[var(--grid-gutter)] text-center"
    >
      <div className="display-xl text-[var(--ink)]">404</div>
      <p className="text-body-editorial mt-6 text-[var(--ink-muted)]">
        {lang === 'id' ? 'Halaman tidak ditemukan.' : 'Page not found.'}
      </p>
      <TextLink to="/" className="mt-6">
        ← {lang === 'id' ? 'Kembali ke Beranda' : 'Back home'}
      </TextLink>
    </main>
  );
}
