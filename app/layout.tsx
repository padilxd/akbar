import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Firefighter Legacy | Selamat Ulang Tahun Pahlawan",
  description: "Sebuah persembahan sinematik dan penghormatan premium untuk seorang pemadam kebakaran.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-brand-dark antialiased">{children}</body>
    </html>
  );
}