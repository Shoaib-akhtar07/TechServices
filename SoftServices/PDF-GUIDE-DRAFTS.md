# PDF guide drafts

## Split a PDF into separate files by page range

- **Suggested slug** `split-pdf-by-page-range`
- **Description** Separate chapters, forms or receipts into multiple PDFs and check the page order before sharing.
- **Tags** PDF organization, split PDF

Use a page-range split when you need several PDF files from one document. For an eight-page packet, you could save the cover and instructions as one file, the application as another, and the supporting documents as a third.

### Split a PDF by chapter or section

1. Open the source PDF in a viewer and identify the start and end of each section. Use the page position in the viewer when the printed page number differs. A report with a cover page might show page 1 in the footer on the viewer's third page.
2. Open [Split PDF](/split-pdf/) and select your document. Choose **Custom ranges** and enter a range for each file. For the eight-page packet, enter `1-2,3-5,6-8`.
3. Click **Split PDF**. Download the files individually if you only need one of them, or download the ZIP and extract it to keep the whole set.
4. Open each output and check its first page, last page and page count before renaming or sending it.

### Which split mode should I use?

Use **Every page as a separate file** for a stack of one-page receipts. Use **Every N pages** when the sections are the same length, such as a set of two-page forms. If you only need a few pages combined into one output, use [Extract Pages](/extract-pages/).

Before sharing a file, check which pages it contains. If an included page contains information you need to conceal, use [Redact PDF](/redact-pdf/) and inspect the exported copy.

## Turn JPG photos into one PDF in the right order

- **Suggested slug** `combine-jpg-photos-into-one-pdf`
- **Description** Combine JPG photos into one PDF, choose page settings and check that small text stays readable.
- **Tags** JPG to PDF, document conversion

Putting photos into one PDF is useful for sending a set of receipts, photographed forms, or assignment pages. The output follows the order you set in the converter, so check the sequence before you download it.

### Build the PDF

1. Open the photos and check that the subject is legible, upright and fully in frame. Crop out the table or background before you combine the photos if it distracts from the document.
2. Open [JPG to PDF](/jpg-to-pdf/) and select all the photos. Reorder them so the first image shows what the reader should see first.
3. Choose the paper size requested by the recipient. If the document will be printed, leave a margin and check that the page orientation gives the photo enough room.
4. Click **Convert to PDF**. Open the downloaded file and confirm the page count and order. Zoom in to check small print, dates and totals.

### What if the PDF is too large to send?

Check the recipient's limit first. Try [Compress PDF](/compress-pdf/) on a copy and compare the original and compressed versions at the same zoom. If a number or signature disappears into the background, keep the more readable version and ask whether the recipient accepts multiple files.

A PDF made from photos contains images of the text. If the recipient needs to search for words or select text, use an OCR workflow and check the recognized text against the images.

## Prepare a PDF for Word conversion

- **Suggested slug** `prepare-pdf-for-word-conversion`
- **Description** Check whether a PDF contains selectable text, prepare scanned pages, and review the converted Word document.
- **Tags** PDF to Word, OCR

Start by opening the PDF and trying to select a line of text. If you can copy it into a plain-text editor and read it, the page has a text layer. If selecting a paragraph highlights the whole page as a picture, the page may be a scan. Check several pages because a PDF can contain both kinds.

### Convert a PDF with selectable text

Open [PDF to Word](/pdf-to-word/), sign in, and add the PDF. Download the resulting document and open it beside the source. Compare section titles, lists and page breaks. Check tables and multi-column pages separately because reading order can change during conversion.

### Prepare scanned pages

For a scanned PDF, use [OCR PDF](/ocr-pdf/) to recognize the text. Rotate sideways pages first and choose the appropriate recognition language. Check names, account numbers and dates against the original. If you plan to convert the recognized PDF to Word, select the searchable PDF output when available, then use that file for conversion.

Keep the source PDF while editing. If the Word output will be used to revise a form or report, compare the edited document against the original once more before distributing it.
