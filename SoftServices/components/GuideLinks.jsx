import Link from 'next/link';
import { guideLinks } from '@/lib/server/content';

export default async function GuideLinks({ tool }) {
  const posts = await guideLinks(tool?.slug);
  if (!posts.length) return null;
  return (
    <section className="mx-auto mt-16 max-w-5xl px-4" aria-labelledby="guide-links-title">
      <h2 id="guide-links-title" className="text-3xl font-semibold">
        {tool ? tool.name + ' guides' : 'Practical PDF guides'}
      </h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(post => (
          <li key={post.slug}>
            <Link href={'/blog/' + post.slug + '/'} prefetch={false}
              className="card card-hover block h-full rounded-2xl p-5">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="mt-5 inline-block underline" href="/blog/">Browse all PDF guides</Link>
    </section>
  );
}
