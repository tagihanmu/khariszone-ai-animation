import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khariszone - AI Animation",
  description:
    "Studio animasi AI yang bikin film pendek vertikal: karakter toon 3D, cerita nyeleneh, suara Indonesia. Rilis pertama: Sotoy Level: Dewa.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#4FB8F5",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
