import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export type LegalSection = { heading: string; body: (string | string[])[] };
export type LegalText = {
  title: string;
  intro?: string;
  updated: string;
  sections: LegalSection[];
  /** A button under the intro (e.g. the deletion request email). */
  action?: { label: string; href: string };
};

/**
 * A legal page in Arabic and English (13-store-launch S4). The store reviewers read the
 * English part; customers mostly the Arabic one. A string in `body` is a paragraph, an
 * array of strings is a bullet list.
 */
export function LegalPage({ path, description, ar, en }: { path: string; description: string; ar: LegalText; en: LegalText }) {
  // #en / #ar links (the app opens /privacy#en in English): jump there once rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === 'en' || id === 'ar') document.getElementById(id)?.scrollIntoView();
  }, []);

  const block = (t: LegalText, lang: 'ar' | 'en') => (
    <section id={lang} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={lang === 'ar' ? 'text-right' : 'text-left'}>
      <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">{t.title}</h1>
      <p className="text-sm text-muted-foreground mb-8">{t.updated}</p>
      {t.intro && <p className="text-lg mb-6 leading-relaxed">{t.intro}</p>}
      {t.action && (
        <a
          href={t.action.href}
          className="inline-block bg-primary text-primary-foreground font-bold rounded-full px-8 py-4 mb-10 shadow-md hover:opacity-90"
        >
          {t.action.label}
        </a>
      )}
      {t.sections.map((s) => (
        <div key={s.heading} className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold mb-3">{s.heading}</h2>
          {s.body.map((b, i) =>
            Array.isArray(b) ? (
              <ul key={i} className={`list-disc mb-4 space-y-2 leading-relaxed ${lang === 'ar' ? 'pr-6' : 'pl-6'}`}>
                {b.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i} className="mb-4 leading-relaxed">
                {b}
              </p>
            ),
          )}
        </div>
      ))}
    </section>
  );

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{`${ar.title} | ${en.title} | تو أوردر To Order`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://toorder.info${path}`} />
      </Helmet>
      <Navbar />
      <main className="container mx-auto px-4 py-20 max-w-3xl">
        <nav className="flex gap-4 justify-end mb-10 text-sm font-semibold" aria-label="Language">
          <a href="#ar" className="underline underline-offset-4">العربية</a>
          <a href="#en" className="underline underline-offset-4">English</a>
        </nav>
        {block(ar, 'ar')}
        <hr className="my-14 border-border" />
        {block(en, 'en')}
      </main>
      <Footer />
    </div>
  );
}
