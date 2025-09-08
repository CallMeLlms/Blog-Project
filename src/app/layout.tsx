import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import{ Head } from 'next/document';

import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "BlogGen | Generate Blog with AI",
  description: "Small fun project created in next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"
    >
{/* className={`${geistSans.variable} ${geistMono.variable} antialiased`} */}
      <body
      >
        {children}
      </body>
    </html>
  );
}
