import { CONTENT_UPDATED, SITE } from '@/lib/site';
import { getSite, listPosts, listTools } from '@/lib/server/content';
import { COMPARISONS } from '@/lib/comparisons';
import { EXAMPLES_UPDATED, TOOL_EXAMPLES } from '@/lib/tool-examples';

// Read current public settings and published posts at request time.
export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const [{ freeMode }, tools, posts] = await Promise.all([getSite(), listTools(), listPosts()]);
  function page(path, updated) {
    const lastModified = updated ? new Date(updated) : null;
    return {
      url: `${SITE.url}${path}`,
      ...(lastModified && Number.isFinite(lastModified.getTime()) ? { lastModified } : {}),
    };
  }
  return [
    page('/'),
    page('/tools/'),
    ...tools.filter((t) => !t.variant).map((t) => page(`/${t.slug}/`, TOOL_EXAMPLES[t.slug] ? EXAMPLES_UPDATED : t.answer ? CONTENT_UPDATED : undefined)),
    ...(freeMode ? [] : [page('/pricing/')]),
    page('/blog/'),
    ...posts.map((p) => page(`/blog/${p.slug}/`, p.updatedAt || p.date)),
    page('/compare/'),
    ...COMPARISONS.map((c) => page(`/compare/${c.slug}/`, c.checked)),
    page('/about/'),
    page('/contact/'),
  ];
}
