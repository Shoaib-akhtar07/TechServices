import Link from 'next/link';
import GuideAd from '@/components/GuideAd';
import { notFound } from 'next/navigation';
import { findPost, findTool, listPosts } from '@/lib/server/content';
import { SITE } from '@/lib/site';
import RichText from '@/components/RichText';
import JsonLd from '@/components/JsonLd';

// Posts published in the admin panel are read from the API at request time.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const post = await findPost(params.slug);
  if (!post) return {};
  return {
    title: { absolute: `${post.title} | ${SITE.name}` },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { type: 'article', title: post.title, description: post.description, url: `/blog/${post.slug}/`, publishedTime: post.date, ...(post.coverImageUrl && { images: [post.coverImageUrl] }) },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, ...(post.coverImageUrl && { images: [post.coverImageUrl] }) },
  };
}

export default async function Post({ params }) {
  const post = await findPost(params.slug);
  if (!post) notFound();
  const [tool, posts] = await Promise.all([post.tool ? findTool(post.tool) : null, listPosts()]);
  const url = `${SITE.url}/blog/${post.slug}/`;
  const authorName = post.author?.name || SITE.name;
  const image = post.coverImageUrl?.startsWith('/') && !post.coverImageUrl.startsWith('//')
    ? `${SITE.url}${post.coverImageUrl}`
    : post.coverImageUrl;
  const tags = new Set(post.tags || []);
  const relatedPosts = posts.filter((item) => item.slug !== post.slug &&
    ((post.tool && item.tool === post.tool) || item.tags?.some((tag) => tags.has(tag)))).slice(0, 3);
  return (
    <article className="mx-auto max-w-3xl px-4 pt-14">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : post.date,
          mainEntityOfPage: url,
          author: authorName === SITE.name ? { '@id': `${SITE.url}/#org` } : { '@type': 'Person', name: authorName },
          publisher: { '@id': `${SITE.url}/#org` },
          ...(image && { image }),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog/` },
            { '@type': 'ListItem', position: 3, name: post.title, item: url },
          ],
        }}
      />
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-600">Home</Link> › <Link href="/blog/" className="hover:text-brand-600">Blog</Link>
      </nav>
      <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-3 text-sm text-slate-500">
        {authorName} · <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </time>
        {post.readingMinutes ? ` · ${post.readingMinutes} min read` : ''}
      </p>
      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImageUrl} alt="" className="mt-8 w-full rounded-3xl object-cover" />
      )}
      <div className="mt-8">
        <RichText blocks={post.body} />
      </div>
      {tool && (
        <div className="mt-12 rounded-3xl bg-brand-600 p-8 text-center text-white">
          <h2 className="text-3xl font-semibold">Try {tool.name} now</h2>
          <p className="mt-2 text-brand-100">{tool.short}</p>
          <Link href={`/${tool.slug}/`} className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">
            Open {tool.name}
          </Link>
        </div>
      )}
      {relatedPosts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Related guides</h2>
          <ul className="mt-4 space-y-3">
            {relatedPosts.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}/`} className="underline hover:text-brand-600">{item.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <GuideAd key={post.slug} />
    </article>
  );
}
