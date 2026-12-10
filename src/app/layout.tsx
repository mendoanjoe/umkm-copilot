import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMKM Copilot · AI coach untuk usaha kecil",
  description: "Tanya soal jualan, harga, promosi atau keuangan usaha kecil. Jawabannya berupa UI interaktif, dibuat dengan OpenUI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
