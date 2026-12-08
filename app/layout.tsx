// app/layout.tsx
// SEO & Layout cho NhatSoft - Software Development & Technology

import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import UtmCaptureTracker from "@/components/UtmCaptureTracker";

// ============================================================
// FONT
// ============================================================

// Font chữ chính
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

// Font monospace dùng cho công nghệ, thông số kỹ thuật, code,
// tags và các thành phần kỹ thuật.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// ============================================================
// VIEWPORT
// ============================================================

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// ============================================================
// SEO METADATA
// ============================================================

export const metadata: Metadata = {
  metadataBase: new URL("https://nhatsoft.com"),

  title: {
    default: "NhatSoft - Software Development & Technology",
    template: "%s | NhatSoft",
  },

  description:
    "NhatSoft phát triển phần mềm, hệ thống Web và nền tảng công nghệ theo nhu cầu thực tế. Tập trung vào kiến trúc hệ thống, ứng dụng doanh nghiệp, API và các giải pháp Web hiện đại.",

  keywords: [
    "NhatSoft",
    "phát triển phần mềm",
    "công ty phần mềm",
    "phát triển Web",
    "ứng dụng Web",
    "phần mềm doanh nghiệp",
    "phát triển phần mềm theo yêu cầu",
    "Web Application",
    "API",
    ".NET",
    ".NET 8",
    "React",
    "Next.js",
    "PostgreSQL",
    "SQL Server",
    "Software Development",
  ],

  authors: [
    {
      name: "NhatSoft",
      url: "https://nhatsoft.com",
    },
  ],

  creator: "NhatSoft",

  publisher: "NhatSoft",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // ==========================================================
  // OPEN GRAPH
  // ==========================================================

  openGraph: {
    type: "website",

    locale: "vi_VN",

    url: "https://nhatsoft.com",

    title: "NhatSoft - Software Development & Technology",

    description:
      "Phát triển phần mềm, hệ thống Web và nền tảng công nghệ theo nhu cầu thực tế.",

    siteName: "NhatSoft",

    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "NhatSoft - Software Development & Technology",
      },
    ],
  },

  // ==========================================================
  // TWITTER / X
  // ==========================================================

  twitter: {
    card: "summary_large_image",

    title: "NhatSoft - Software Development & Technology",

    description:
      "Phát triển phần mềm, hệ thống Web và nền tảng công nghệ theo nhu cầu thực tế.",

    images: ["/opengraph-image.png"],
  },

  // ==========================================================
  // ROBOTS
  // ==========================================================

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ============================================================
// ROOT LAYOUT
// ============================================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Material Symbols Outlined */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className="
          bg-white
          font-sans
          text-slate-800
          text-[15px]
          leading-relaxed
          antialiased
          selection:bg-brand-600
          selection:text-white
          min-h-screen
          flex
          flex-col
        "
      >
        <UtmCaptureTracker />
        <Header />

        <main className="flex-grow flex flex-col">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
