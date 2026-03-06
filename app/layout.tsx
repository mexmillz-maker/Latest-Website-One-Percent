import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "One Percent Club - PDF Faithful Desktop Build",
  description: "A desktop-first faithful recreation using the PDF pages as the visual source of truth.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
