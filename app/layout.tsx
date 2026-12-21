import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gaffywakeel.vercel.app";
const title = "Abdulwakeel Abdulgafar, Software Engineer";
const description =
  "Software engineer and product designer, remote worldwide. Flutter, Laravel, Next.js, Supabase, interactive 3D websites, backend APIs, machine learning, UI UX design and animated explainers.";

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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Apps, websites and systems people can trust" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@gaffywakeel",
    images: ["/og-image.png"],
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
