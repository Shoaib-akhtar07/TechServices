export const EXAMPLES_UPDATED = '2026-12-12';

export const TOOL_EXAMPLES = {
  "merge-pdf": {
    "title": "Combine application documents into one PDF on your phone",
    "answer": "Add at least two PDFs, put the files in the order requested by the form, then select Merge PDF. Each file keeps its original page order. The merge takes place on your device.",
    "steps": [
      "Put the cover letter first, the CV second and the supporting documents last if the form asks for that order.",
      "Use the arrows to reorder the files before creating the PDF.",
      "Open the download and check the first page, the transitions between documents and the total page count."
    ],
    "related": [
      [
        "jpg-to-pdf",
        "Turn photos into a PDF first"
      ],
      [
        "compress-pdf",
        "Reduce the size of the combined PDF"
      ]
    ]
  },
  "compress-pdf": {
    "title": "Compress a PDF under 200 KB for an upload form",
    "answer": "Try Light if the PDF needs selectable text, or Recommended for a photo-heavy scan. Choose the 200 KB upload limit to check each result before downloading. Whether a file fits under 200 KB depends on its pages and images.",
    "steps": [
      "Keep the original. If a scan is still above 200 KB, try Extreme from that original and check the size again.",
      "Zoom in on small print, dates and barcodes in the downloaded PDF. Recommended and Extreme turn pages into images, so text may no longer be selectable.",
      "If the upload instructions allow it, keep only the required pages or send separate parts. Leave a little space below the limit because file managers may round the displayed size."
    ],
    "related": [
      [
        "extract-pages",
        "Keep the required pages in one PDF"
      ],
      [
        "split-pdf",
        "Make separate attachments"
      ]
    ]
  },
  "split-pdf": {
    "title": "Split a PDF into separate files by page range",
    "answer": "Choose Custom ranges and enter ranges separated by commas. In an eight-page PDF, entering 1-3, 4-8 creates one PDF with three pages and another with five.",
    "steps": [
      "Count page positions from the start of the PDF. A cover page counts as page 1 even when the first printed page number appears later.",
      "Enter 1-3, 4-8 in Page ranges, then select Split PDF.",
      "Download either file separately or download them together as a ZIP and open both results."
    ],
    "related": [
      [
        "extract-pages",
        "Save selected pages together in one PDF"
      ],
      [
        "merge-pdf",
        "Merge PDF files back together"
      ]
    ]
  },
  "extract-pages": {
    "title": "Save a single page of a PDF as a new file",
    "answer": "Enter one page position in Pages to keep. For example, entering 7 creates a new PDF containing the seventh page only. You can enter 2, 5-7 to combine several selected pages in one new file.",
    "steps": [
      "Check the page position in your viewer. If a cover and contents page come first, the page printed as 1 might be the third page of the file.",
      "Enter the page position and select Extract pages.",
      "Open the download and check that it contains the intended page before sharing it."
    ],
    "related": [
      [
        "split-pdf",
        "Make a separate PDF for each page range"
      ]
    ]
  },
  "ocr-pdf": {
    "title": "Make an Urdu scan searchable",
    "answer": "Choose Urdu as the document language and Searchable PDF as the output to keep the page image and add recognized text. Choose Plain text when you need a separate text file instead.",
    "steps": [
      "Start with an upright scan. Crop excess borders and use an image where small characters are clear.",
      "Sign in, select Urdu, choose your output and run OCR. The file is processed on the server.",
      "Search the result for a word you can see on the page. Check names, numbers and mixed Urdu-English passages against the scan before reusing the text."
    ],
    "related": [
      [
        "rotate-pdf",
        "Rotate sideways PDF pages before OCR"
      ]
    ]
  }
};
