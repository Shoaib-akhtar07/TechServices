import ToolGrid from '@/components/ToolGrid';

const title = 'PDF and Image Tools';
const description = 'Find the right tool to merge, split, compress, convert or sign a PDF, or resize and convert images.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/tools/' },
  openGraph: { title, description, url: '/tools/', type: 'website' },
  twitter: { title, description, card: 'summary_large_image' },
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:pt-16">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="text-5xl font-semibold sm:text-6xl">PDF and image tools</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{description}</p>
      </header>
      <ToolGrid />
    </div>
  );
}
