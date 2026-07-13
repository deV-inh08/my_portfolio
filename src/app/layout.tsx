import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tran Duong Vinh",
  description: "My portfolio - Software engineer",
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Portfolio',
    images: [
      {
        url: '/og/portfolio.png',
        width: 1200,
        height: 630,
        alt: 'thumbnail'
      }
    ],
    locale: 'vi_VN'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
