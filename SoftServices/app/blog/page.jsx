import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { listPosts, listTools } from '@/lib/server/content';
import { SITE } from '@/lib/site';
import { TOOL_EXAMPLES } from '@/lib/tool-examples';

const title = 'PDF Guides & Tips';
const description = 'Learn how to merge application documents, compress PDFs for upload and convert files with step-by-step examples.';
const url = SITE.url + '/blog/';
export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default async function Blog() {
  const [posts, tools] = await Promise.all([listPosts(), listTools()]);
  const examples = tools.filter(t => !t.variant && TOOL_EXAMPLES[t.slug]).slice(0, 4);
  return (
    <div className="mx-auto max-w-4xl px-4 pt-14">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: title, description, url, isPartOf: { '@id': SITE.url + '/#website' },
        mainEntity: { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({
          '@type': 'ListItem', position: i + 1, name: p.title, url: url + p.slug + '/',
        })) },
      }} />
      <h1 className="text-5xl font-semibold">PDF guides &amp; tips</h1>
      {examples.length > 0 && <section className="mt-8">
        <h2 className="text-2xl font-semibold">Common PDF tasks</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {examples.map(({ slug }) => (
            <div key={slug} className="card rounded-2xl p-5">
              <h3 className="font-semibold"><Link className="underline" href={'/' + slug + '/#worked-example'}>{TOOL_EXAMPLES[slug].title}</Link></h3>
              <p className="mt-2">{TOOL_EXAMPLES[slug].answer}</p>
            </div>
          ))}
        </div>
      </section>}
      <h2 className="mt-10 text-2xl font-semibold">Step-by-step guides</h2>
      <div className="mt-5 space-y-5">
        {posts.map((p) => (
          <Link key={p.slug} href={'/blog/' + p.slug + '/'} className="block card card-hover rounded-2xl p-6">
            <time dateTime={p.date} className="text-sm text-slate-500">
              {new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
            <h3 className="mt-1 text-2xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{p.description}</p>
          </Link>
        ))}
        {!posts.length && <p>No guides yet.</p>}
      </div>
    </div>
  );
}
