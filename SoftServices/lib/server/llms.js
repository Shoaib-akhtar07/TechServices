import 'server-only';
import { SITE } from '@/lib/site';
import { CATEGORIES, COMMON_FAQS } from '@/lib/tools';
import { FORMATS } from '@/lib/image-formats';
import { COMPARISONS } from '@/lib/comparisons';
import { TOOL_EXAMPLES } from '@/lib/tool-examples';
import { getSite, listPosts, listTools } from './content';

// /llms.txt (a short map) and /llms-full.txt (every tool's how-to in Markdown) for AI assistants.
// A community proposal (llmstxt.org): Google Search ignores it; other AI tools may read it.

const one = (s) => String(s || '').replace(/\s+/g, ' ').trim();

export async function buildLlms({ full = false } = {}) {
  const [{ freeMode, email }, allTools, posts] = await Promise.all([getSite(), listTools(), listPosts()]);
  const tools = allTools.filter((tool) => !tool.variant);
  const visible = new Set(tools.map(({ slug }) => slug));
  const examples = Object.entries(TOOL_EXAMPLES).filter(([slug]) => visible.has(slug));
  const out = [];
  out.push(`# ${SITE.name}`);
  out.push(
    `> ${SITE.name} (${SITE.url}) provides browser-based PDF and image tools, including merging, splitting, compression and signing. Some conversion and OCR tools run on the server.`,
  );
  out.push(
    [
      '## Start here',
      '',
      `- [Tools directory](${SITE.url}/tools/): search and filter available tools by category.`,
      `- [Privacy policy](${SITE.url}/privacy/): browser processing, server processing and export practices.`,
      `- [PDF guides](${SITE.url}/blog/): step-by-step workflows and document tips.`,
      `- [Contact](${SITE.url}/contact/): ${email}.`,
      '',
      '## Processing and access',
      '',
      '- Browser tools process files on the device. Supported formats and options are listed on each tool page.',
      '- Server tools receive files for the duration of a processing request. Office conversions use temporary working files.',
      freeMode ? '- Account-based tools require sign-in.' : '- Account-based tools require a Pro subscription.',
    ].join('\n'),
  );

  if (examples.length) {
    out.push("## Worked examples\n\n" + examples.map(([slug, example]) =>
      `- [${example.title}](${SITE.url}/${slug}/#worked-example): ${example.answer}`,
    ).join("\n"));
  }

  for (const c of CATEGORIES) {
    const list = tools.filter((t) => t.category === c.id);
    if (!list.length) continue;
    out.push(`## ${c.name}\n\n` + list.map((t) => `- [${one(t.name)}](${SITE.url}/${t.slug}/): ${one(t.answer || t.short)}`).join('\n'));
  }

  if (posts.length) out.push(`## Guides\n\n` + posts.map((p) => `- [${one(p.title)}](${SITE.url}/blog/${p.slug}/): ${one(p.description)}${p.tool && visible.has(p.tool) ? " [Open tool](" + SITE.url + "/" + p.tool + "/)" : ""}`).join('\n'));

  out.push(
    `## Optional\n\n` +
      [
        ...(full ? [] : [`- [Full tool reference](${SITE.url}/llms-full.txt): every tool's steps and FAQs in one Markdown file`]),
        `- [About ${SITE.name}](${SITE.url}/about/): who makes the site and how it works`,
        ...COMPARISONS.map((c) => `- [${c.competitor} alternative](${SITE.url}/compare/${c.slug}/): ${SITE.name} compared with ${c.competitor}, sourced`),
        ...(freeMode ? [] : [`- [Pricing](${SITE.url}/pricing/): Pro plan prices`]),
      ].join('\n'),
  );

  if (full) {
    out.push('---\n\n# Tool reference');
    for (const t of tools) {
      const example = TOOL_EXAMPLES[t.slug];
      const faqs = [...(t.faqs || []), ...(t.premium ? [] : COMMON_FAQS)];
      out.push(
        [
          `## [${one(t.name)}](${SITE.url}/${t.slug}/)`,
          t.editor
            ? 'Access: sign-in required. Drafts are edited in the browser and sent to the server when exported.'
            : t.premium
              ? 'Access: sign-in required. Files are processed on the server.'
              : 'Access: browser processing without sign-in.',
          '',
          one(t.answer || t.description),
          ...(t.from && t.to
            ? ['', `| | ${FORMATS[t.from].name} | ${FORMATS[t.to].name} |`, '|---|---|---|',
               ...['compression', 'transparency', 'animation', 'bestFor'].map((k) => `| ${k === 'bestFor' ? 'Best for' : k[0].toUpperCase() + k.slice(1)} | ${FORMATS[t.from][k]} | ${FORMATS[t.to][k]} |`)]
            : []),
          '',
          'Steps:',
          ...t.steps.map((s, i) => `${i + 1}. ${one(s)}`),
          ...(example ? [
            "",
            `Worked example: ${example.title}`,
            example.answer,
            ...example.steps.map((step, i) => `${i + 1}. ${step}`),
          ] : []),
          ...(faqs.length ? ['', 'FAQ:', ...faqs.map((f) => `- **${one(f.q)}** ${one(f.a)}`)] : []),
        ].join('\n'),
      );
    }
  }
  return out.join('\n\n') + '\n';
}

export const markdownResponse = (text) =>
  new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
