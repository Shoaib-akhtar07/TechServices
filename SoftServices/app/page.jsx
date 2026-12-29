import GuideLinks from '@/components/GuideLinks';
import Link from 'next/link';
import { ShieldCheck, Zap, Infinity as InfinityIcon, Smartphone, Moon, Package, Crown } from 'lucide-react';
import ToolGrid from '@/components/ToolGrid';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { getSite, listTools } from '@/lib/server/content';

export const metadata = { alternates: { canonical: '/' } };

const FEATURES = [
  { icon: ShieldCheck, title: 'Local processing', text: 'Browser tools process your files on your device.' },
  { icon: Zap, title: 'Direct downloads', text: 'Download your processed files from the tool page.' },
  { icon: InfinityIcon, title: 'Free browser tools', text: 'Use the browser tools without creating an account.' },
  { icon: Package, title: 'Batch & ZIP', text: 'Process many files at once and grab every result in a single ZIP download.' },
  { icon: Smartphone, title: 'Works everywhere', text: 'Android, iPhone, Windows, Mac or Linux — any modern browser, no app to install.' },
  { icon: Moon, title: 'Dark mode', text: 'Easy on the eyes at night, with a theme that follows your system settings.' },
];

const faqs = (tools) => [
  { q: 'What is PdfSolution?', a: `PdfSolution offers ${tools.filter((t) => !t.premium).length} browser tools for working with PDF files and images. The tools directory also lists account-based editors and converters.` },
  { q: 'Do I need to create an account?', a: 'You can merge, split, compress and sign PDFs without an account. Office conversions, OCR and PDF password tools require sign-in.' },
  { q: 'Are my documents uploaded to a server?', a: 'Browser tools process files locally. Office conversions, OCR and PDF password tools send files to the server for processing.' },
  { q: 'Is there a file size limit?', a: 'Browser tools depend on your device’s available memory. Server tools apply upload size limits.' },
];

export default async function Home() {
  const [{ freeMode }, TOOLS] = await Promise.all([getSite(), listTools()]);
  const FAQS = faqs(TOOLS);
  const primaryTool = TOOLS.find((tool) => tool.slug === 'merge-pdf');
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ItemList',
              name: 'PDF tools',
              itemListElement: TOOLS.filter((t) => !t.variant).map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${SITE.url}/${t.slug}/` })),
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />

      {/* Pulled up behind the floating header so the cream background reaches the top of the page. */}
      <section className="relative -mt-20 overflow-hidden bg-gradient-to-b from-cream-200 to-cream-100 pt-20 font-display dark:from-[#16120d] dark:via-slate-950 dark:to-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.9),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(154,118,70,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-10 text-center sm:pt-16">
          <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            Free online PDF tools
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
            Merge, split, compress and sign PDFs in your browser. Sign in for Office conversions, OCR and PDF password tools.
          </p>
          <div className="mx-auto mt-8 flex flex-wrap justify-center gap-4">
            {primaryTool && (
              <Link href={`/${primaryTool.slug}/`} className="btn-primary px-8 py-4 text-[17px]">
                {primaryTool.name}
              </Link>
            )}
            <Link
              href="/tools/"
              className="btn-secondary px-8 py-4 text-[17px]"
            >
              Explore all <span className="text-bronze-500 dark:text-bronze-300">tools</span>
            </Link>
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Browser tools keep files on your device
          </p>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl scroll-mt-28 px-4" aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="sr-only">All PDF tools</h2>
        <ToolGrid />
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">What you can do with the browser tools</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl card p-6">
              <Icon className="h-8 w-8 text-brand-600" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950 p-8 text-white sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3 py-1 text-sm font-semibold text-amber-300">
                <Crown className="h-4 w-4" /> {freeMode ? 'Free with an account' : 'PdfSolution Pro'}
              </p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">{freeMode ? 'Word, Excel and OCR — free.' : 'Need Word, Excel or OCR? Go Pro.'}</h2>
              <p className="mt-4 text-slate-300">
                Convert PDFs to editable Office files and back, turn scans into searchable text, and lock documents with AES-256 passwords.
              </p>
              {freeMode ? (
                <Link href="/signup/" className="mt-8 btn-gold">
                  Create a free account
                </Link>
              ) : (
                <Link href="/pricing/" className="mt-8 btn-gold">
                  <Crown className="h-5 w-5" /> See plans
                </Link>
              )}
            </div>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              {TOOLS.filter((t) => t.premium).map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}/`} className="block rounded-xl bg-white/5 px-4 py-3 font-medium ring-1 ring-white/10 hover:bg-white/10">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">How it works</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {['Pick a tool and add your files', 'Adjust options if you like', 'Download the result instantly'].map((s, i) => (
            <li key={s} className="card rounded-2xl p-6 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</span>
              <p className="mt-4 font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-4">
        <h2 className="text-center text-4xl font-semibold sm:text-5xl">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl card p-5">
              <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
              <p className="mt-3 text-slate-600 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <GuideLinks />
    </>
  );
}
