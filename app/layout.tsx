import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "COREVANTA TECHNOLOGIES - Built for Growth. Designed to Scale.",
  description:
    "We build strong digital foundations that give your business a competitive edge. From web development to scalable cloud solutions, we transform your vision into reality.",
  keywords: [
    "web development",
    "cloud solutions",
    "mobile apps",
    "UI/UX design",
    "digital transformation",
    "Corevanta Technologies",
  ],
  openGraph: {
    title: "COREVANTA TECHNOLOGIES - Built for Growth. Designed to Scale.",
    description:
      "We build strong digital foundations that give your business a competitive edge.",
    url: "https://corevanta.com",
    siteName: "Corevanta Technologies",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "COREVANTA TECHNOLOGIES - Built for Growth. Designed to Scale.",
    description:
      "We build strong digital foundations that give your business a competitive edge.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                     focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg
                     focus:bg-teal focus:text-deep-blue focus:font-bold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
