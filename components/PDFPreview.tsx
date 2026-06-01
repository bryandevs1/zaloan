"use client";

import { useState, useEffect } from "react";
import { HiOutlineDocumentText, HiOutlineDownload } from "react-icons/hi";

export default function PDFViewer({ file }) {
  const [isClient, setIsClient] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-[600px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading PDF viewer...</p>
        </div>
      </div>
    );
  }

  // Method 1: Use Google Docs Viewer (works well with Cloudinary raw files)
  const googleDocsViewer = `https://docs.google.com/viewer?url=${encodeURIComponent(file.url)}&embedded=true`;

  // Method 2: For direct PDF viewing (if CORS allows)
  const directView = file.url;

  return (
    <div className="w-full">
      {error ? (
        <div className="text-center py-12">
          <div className="bg-red-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <HiOutlineDocumentText className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Unable to Preview PDF
          </h3>
          <p className="text-slate-600 mb-6">
            The PDF cannot be displayed in the browser. Please download it to
            view.
          </p>
          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = file.url;
              link.download = file.originalName || "document.pdf";
              link.click();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <HiOutlineDownload className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = file.url;
                link.download = file.originalName || "document.pdf";
                link.click();
              }}
              className="p-2 bg-white/90 hover:bg-white rounded-lg shadow-lg transition-colors"
              title="Download PDF"
            >
              <HiOutlineDownload className="w-5 h-5 text-slate-700" />
            </button>
          </div>
          <iframe
            src={googleDocsViewer}
            className="w-full h-[80vh] rounded-lg"
            title={`PDF Preview - ${file.originalName || "Document"}`}
            style={{ border: "none" }}
            onError={() => setError(true)}
          />
        </div>
      )}
    </div>
  );
}
