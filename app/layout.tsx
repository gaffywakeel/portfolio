import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://portfolio-gaffywakeels-projects.vercel.app";
const title = "Abdulwakeel Abdulgafar, Software Engineer";
const description =
  "Software engineer and product designer, remote worldwide. Backend, fintech, Flutter, Laravel, Python and machine learning. Software that holds money honestly.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Abdulwakeel Abdulgafar",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Software that holds money honestly" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@gaffywakeel",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
