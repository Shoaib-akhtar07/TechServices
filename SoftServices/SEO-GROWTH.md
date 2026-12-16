# PdfSolution search and growth

PdfSolution is the public product name. The public origin specified in the brief is `https://pdfsolutiobtools.com`. Set `SITE_URL=https://pdfsolutiobtools.com` in Coolify and rebuild the web service. Set `NEXT_PUBLIC_SITE_URL` before a direct Next.js build. Confirm `NEXTAUTH_URL` uses the same public origin. Confirm the proxy sends HTTP and alternate hosts to the primary HTTPS origin with permanent redirects. Keep existing tool paths and trailing slashes.

## Inventory

| Surface | Implementation |
| --- | --- |
| Homepage, tools directory, search | `SoftServices/app/page.jsx`, `app/tools/page.jsx`, `app/search/page.jsx` |
| Tool registry and localized format facts | `SoftServices/lib/tools.js`, `lib/image-formats.js` |
| Browser processing | `SoftServices/lib/processors.js` and the PDF.js worker |
| Server processing | Next.js `/api/premium/{tool}/`, LibreOffice, OCR and in-memory converters |
| Document editors and export | Next.js editor components and `/api/editor/export/` |
| Blog, guides, comparisons | `/blog/`, `/blog/{slug}/`, `/compare/`, `/compare/{slug}/`; ASP.NET posts API and frontend fallback guides |
| Supporting pages | About, contact, privacy, terms and pricing when enabled |
| Accounts and payments | NextAuth session, ASP.NET authentication and billing, Stripe, PayPal and manual payments |
| Persistence | EF Core with SQLite or SQL Server. Existing tables support users, subscriptions, payment records, settings and blog posts |
| Search discovery | Next Metadata API, Open Graph images, `sitemap.xml`, `robots.txt`, existing `llms.txt` endpoints and structured data |

Browser PDF actions include merge, split, remove, extract, organize, rotate, compare, compress, repair, flatten, grayscale, JPG/PNG/image to PDF, scan to PDF, PDF to JPG/PNG/text/Markdown, text to PDF, sign, watermark, page numbering, metadata editing, crop, text overlays and redaction. Image actions include compression, resizing, conversion, ICO, cropping, rotation, watermarking and the generated format pairs. Signed-in tools include the four document creation editors, PDF to Word/Excel/PowerPoint, Word/Excel/PowerPoint/HTML to PDF, OCR, PDF protection and PDF unlocking. The registry and processors are the sources of truth for each slug, accepts list, options and availability.

The blog API supports published and managed listings, tags, details, CRUD and cover uploads. Editorial categories and author profiles would require additional product work. Verify what is already published before creating an article. No API contract or database changes are required for the tools directory or analytics.

## Search Console, Bing and Analytics

The sitemap includes the main directory, visible primary tools, published articles, and public supporting pages that have a search purpose. It omits generated image-format shortcuts outside the featured set, privacy and terms pages, and utility routes such as login and internal search. The excluded public pages return `noindex` and remain crawlable so search engines can read that directive. Existing format shortcuts still work and are available through tool search. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Robots meta tags](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

1. Add a **Domain** property for `pdfsolutiobtools.com` in Google Search Console. Publish the TXT value shown by Google at the domain root using the DNS provider and then verify ownership. Keep the record in DNS. [Google verification instructions](https://support.google.com/webmasters/answer/9008080)
2. Submit `https://pdfsolutiobtools.com/sitemap.xml` in the Sitemaps report. Inspect the homepage, directory, a free tool, an account-based tool and a blog article. Check the live test and Google's selected canonical after crawling. [Google sitemap instructions](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. Import the verified property into Bing Webmaster Tools or use Bing's meta tag. For the meta method, enter only the code in **Admin → Settings → Search engines**. Submit the same sitemap and check processing status. [Bing verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) · [Bing sitemaps](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed)
4. Create a GA4 property and web stream, disable Enhanced Measurement for this stream to avoid duplicating manual page views and collecting automatic download or search details, and set `NEXT_PUBLIC_GA_MEASUREMENT_ID` before the Next.js build. In a test browser, enable the footer preference and confirm page views and tool events in Realtime or DebugView. Disable the footer preference and confirm subsequent tool activity is absent. [GA4 setup](https://support.google.com/analytics/answer/14183469) · [DebugView](https://support.google.com/analytics/answer/7201382)
5. Register `tool_slug` as an event-scoped custom dimension. Use `tool_started`, `tool_succeeded`, `tool_failed`, and `tool_download` for browser and server file-tool funnels. Use `tool_download` as a key event if downloads are the desired conversion. Multiple downloads can follow one success. Editor exports are outside this funnel.

After deployment, confirm the sitemap location in robots.txt, every sitemap URL and the canonical on the homepage use `https://pdfsolutiobtools.com`. Then submit the current `/sitemap.xml` and remove any superseded sitemap submissions. Inspect one retained tool and one excluded format shortcut. The retained tool should return a canonical 200 and appear in the sitemap. The shortcut should return 200 with `noindex` and be absent from the sitemap. Search Console reports may take time to reflect a recrawl.

PdfSolution exposes `/llms.txt` and `/llms-full.txt` as Markdown. They share the curated tool set and published article links, and explain which workflows require sign-in or server processing. Search and answer engines can also read visible HTML instructions, breadcrumbs, and article metadata.

## 90-day editorial calendar

The [starter article drafts](PDF-GUIDE-DRAFTS.md) cover splitting by page range, turning JPG photos into one PDF, and preparing a PDF for Word conversion.

Validate topic demand with Search Console queries and country filters for the US, UK, Canada, Australia, India and Pakistan. Use one English page per intent, and add regional pages only when the workflow differs meaningfully. The starting topics are hypotheses without verified country-level volumes.

| Week | Article or update | Destination |
| --- | --- | --- |
| 1 | Refresh the existing file-size guide with a test procedure | Compress PDF |
| 2 | Refresh the merge guide with ordering and output checks | Merge PDF |
| 3 | How to split a PDF into ranges or extract selected pages | Split PDF, Extract Pages |
| 4 | Turn several JPG photos into a PDF in the right order | JPG to PDF |
| 5 | Distinguish text PDFs from scanned PDFs before Word conversion | PDF to Word, OCR PDF |
| 6 | Update the JPG versus PNG guide using the same sample page | PDF to JPG, PDF to PNG |
| 7 | Correct sideways PDF pages and check the download | Rotate PDF |
| 8 | Reorder and remove pages in a PDF packet | Organize PDF, Remove Pages |
| 9 | Protect a PDF with a password and verify reopening | Protect PDF |
| 10 | Add page numbers for a submission packet | Add Page Numbers |
| 11 | Find and change PDF metadata before sharing a copy | Edit PDF Metadata |
| 12 | Flatten a filled form and confirm fields in the result | Flatten PDF |
| 13 | Review indexing and query data, update pages with impressions, and resolve overlapping intent | Tools and blog |

Use original sample files and record how each example was tested. Include access requirements, format limits, and what to check after download. Use a real contributor or the publishing organization when appropriate. Cite factual sources and link from the guide to the applicable tool. Google recommends accessible pages and original, helpful content for discovery in generative search. [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Outreach and monitoring

| Opportunity | Pitch and first check |
| --- | --- |
| Library and college digital-skills resource lists | Offer the page-order and compression guides. Confirm the resource page accepts suggestions. |
| Educators and accessibility practitioners | Offer a tested scanned-PDF workflow. Verify the output is searchable and avoid claims about full document accessibility. |
| Product Hunt | Prepare a launch with a working tool URL, representative screenshots and a concise description. [Posting instructions](https://help.producthunt.com/en/articles/479557-how-to-post-a-product) |
| AlternativeTo | Check for an existing listing, then add the application with accurate platform and pricing details. [Submission FAQ](https://alternativeto.net/faq/) |
| Developer communities and relevant Reddit or Quora threads | Answer the actual workflow question in full. Disclose the affiliation and link only where rules allow. |
| Editorial newsletters and office workflow blogs | Offer an original sample packet with before-and-after results. Pitch a guide specific to their audience. |

Resource curator draft

> Hi [Name], I maintain PdfSolution, a PDF tool site. I saw your guide on [specific task]. We have a walkthrough for [related task] that includes [tested example] and explains how to check the result. Here is the guide if it fits your resource list. [URL]

Editorial draft

> Hi [Name], your readers asked about [specific workflow] in [article or issue]. I can contribute a short walkthrough with original sample files and actual output checks for [task]. Would that fit a future issue?

Record weekly impressions, clicks, CTR, newly indexed pages and sitemap errors by route type and country. Compare rolling 28-day periods once there is enough data. Pair Search Console clicks with GA4 organic landing pages and opt-in tool successes, recording the different coverage of each system. Track mobile LCP, INP and CLS from field data when the origin qualifies. Use Lighthouse for local regressions, and annotate significant releases and publications.

## Local verification

- Built the Next.js production bundle and the patched ASP.NET API. The 90 tool routes are in the catalog. The font stacks use Georgia and system sans-serif fonts so the build does not fetch fonts from Google.
- Reduced the isolated fixture's sitemap from 100 URLs to 64 before adding two test articles. All 66 submitted URLs returned HTTP 200 with one H1 and the expected canonical. Embedded JSON-LD parsed as JSON. The smoke check covered newly published article routes, related guides, noindex exclusions, both LLM Markdown endpoints, robots.txt, an unknown route's 404, trailing-slash normalization, and the anonymous premium route's 401.
- In headless Chrome at 375 CSS pixels, opened the directory without horizontal overflow and used Merge PDF, Rotate PDF, Compress PDF, and PDF to JPG. The downloaded merge contained both pages in the requested order. Confirmed opt-in analytics events and the opt-out flag in an earlier test build with outbound analytics requests blocked.
- Live DNS, ownership verification, indexing, Analytics ingestion, field Web Vitals, screen-reader behavior, and the remaining tool outputs require separate verification. The initial articles are editorial drafts and the outreach templates are ready for individual customization.

The browser PDF loader disables PDF.js evaluation, matching the server loader. Server conversions enforce the total file payload limit after multipart parsing and retry Office temporary-directory cleanup. The hosting proxy still needs its own request-size limit before Next.js reads a large multipart body.

## Traffic and advertising rollout

In Coolify, set NEXT_PUBLIC_GA_MEASUREMENT_ID to the GA4 web stream ID and NEXT_PUBLIC_ADSENSE_CLIENT to the site's ca-pub- ID. Rebuild web. Check the homepage google-adsense-account tag and compare /ads.txt to the exact Direct record in AdSense. Blank or invalid IDs intentionally produce no seller record. See https://support.google.com/adsense/answer/12171612.

Leave Auto ads off. Keep NEXT_PUBLIC_ADSENSE_BLOG_SLOT blank until site approval and consent integration. Use a responsive display unit. Connect the consent platform to set window.pdfSolutionAdsConsent to true only after advertising permission and dispatch window.dispatchEvent(new Event('pdfsolution:ads-consent')) on changes. On withdrawal set it false, dispatch and reload to clear the loaded script. Use a Google-certified CMP where required (https://support.google.com/adsense/answer/13554116). Rebuild with the 10-digit slot ID. Test a fresh article visit before and after consent. Check that no ad unit appears in tools or account pages. The script can persist across client-side navigation after consent.

Verify the domain in Search Console using DNS or the admin verification field. Submit /sitemap.xml. Inspect the homepage, /merge-pdf/ and one published guide. Compare the latest 28 complete days to the previous 28 by page and query. Check indexing exclusions and selected canonical before changing content. Impressions with few clicks call for checking query intent, position and snippets. Compare clicks with server landing requests and GA4 organic sessions. GA4 only counts opted-in users. Test with footer consent in Realtime and verify that opting out stops new events.
