import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdulwakeel Abdulgafar, Software Engineer",
  description:
    "Software engineer and product designer, remote worldwide. Backend, fintech, Flutter, Laravel, Python and machine learning. Software that holds money honestly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
