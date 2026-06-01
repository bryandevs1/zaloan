// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "ZaLoan - Quick Loans, Quick Approval in South Africa",
  description:
    "Get quick loans in South Africa with ZaLoan. Minimal documentation, fast approval within 24-48 hours. Apply now!",
  icons: {
    icon: "/icon.png", // Points to public/favicon.ico
    shortcut: "/shortcut-static-icon.png",
  },
  keywords:
    "loans, south africa, quick loans, instant loans, zaloan, loan application",
  authors: [{ name: "ZaLoan" }],
  openGraph: {
    title: "ZaLoan - Quick Loans in South Africa",
    description: "Get approved for a loan within 24-48 hours",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
