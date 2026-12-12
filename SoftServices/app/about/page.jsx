import StaticPage from '@/components/StaticPage';
import { SITE } from '@/lib/site';
import { getSite, listTools } from '@/lib/server/content';

export async function generateMetadata() {
  const [site, tools] = await Promise.all([getSite(), listTools()]);
  return { title: 'About Us', description: `${SITE.name} is a free, private online toolkit with ${tools.length} PDF and image tools, built by ${site.developer}. Learn how we keep your files safe.`, alternates: { canonical: '/about/' } };
}

export default async function About() {
  const TOOLS = await listTools();
  return (
    <StaticPage
      title={`About ${SITE.name}`}
      blocks={[
        { p: `${SITE.name} offers ${TOOLS.filter((t) => !t.premium).length} browser tools for PDFs and images, including merging, compression and signing. Office conversions, OCR and PDF password tools use server processing. You can check the [privacy policy](/privacy/) for details.` },
        { h2: 'What we believe' },
        { ul: ['Everyday document tasks should be free.', 'Privacy should be the default, not a premium feature.', 'Tools should be fast, simple and work on any device.'] },
        { h2: 'How it works' },
        { p: 'Browser tools use libraries such as pdf-lib and Mozilla’s PDF.js to read and modify files on your device. Document editors can store drafts in your browser and use the server to generate exports.' },
        { p: 'Have an idea for a new tool? [Get in touch](/contact/).' },
      ]}
    />
  );
}
