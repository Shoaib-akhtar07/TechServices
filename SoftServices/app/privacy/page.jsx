import StaticPage from '@/components/StaticPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Privacy Policy', description: `How ${SITE.name} handles documents, accounts, payments and optional analytics.`, alternates: { canonical: '/privacy/' }, robots: { index: false, follow: true } };

export default function Privacy() {
  return (
    <StaticPage
      title="Privacy policy"
      blocks={[
        { p: 'Last updated: October 2026.' },
        { h2: 'Free tools' },
        { p: `Files you open with the free ${SITE.name} tools are processed entirely inside your browser. They are not uploaded to, stored on or transmitted to our servers or any third party.` },
        { h2: 'Pro tools' },
        { p: 'Office conversions, OCR and PDF password tools send files to the server and return the result in the same request. Office conversions use temporary working files and attempt cleanup when the conversion finishes or fails. The password tools use the password you provide to process that request.' },
        { h2: 'Document editors' },
        { p: 'Drafts can be saved in your browser. Exporting a document sends its contents to the server to generate the download.' },
        { h2: 'Your account' },
        { p: 'When you create an account we store your name, email address and a securely hashed password (we never store the password itself), plus your subscription status.' },
        { h2: 'Payments' },
        { p: 'When available, Stripe and PayPal handle payment details on their checkout pages. We keep account and transaction records to manage subscriptions. For manual payments, we also receive the payment details you submit for review.' },
        { h2: 'Cookies and local storage' },
        { p: 'We use a session cookie to keep you logged in and local storage to remember your theme and analytics preference.' },
        { h2: 'Advertising on guides' },
        { p: 'When advertising is enabled and you consent, Google AdSense may use cookies, your IP address and page information to serve and measure ads on guides. Advertising consent is separate from analytics.' },
        { h2: 'Optional analytics' },
        { p: 'If you enable analytics in the footer, Google Analytics receives page views and tool activity, including which tool you used and whether a job succeeded. The app omits filenames, document contents and processing error messages from these events. Google Analytics can use cookies to measure visits. Use the same footer control to stop future collection in this browser.' },
        { h2: 'Deleting your data' },
        { p: `Email ${SITE.email} from your account address to delete your account and all associated data.` },
      ]}
    />
  );
}
