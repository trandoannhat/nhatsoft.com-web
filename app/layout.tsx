import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import UtmCaptureTracker from "@/components/UtmCaptureTracker";
import FloatingZaloCta from "@/components/FloatingZaloCta";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1e40af",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nhatsoft.com"),

  title: {
    default: "NhatSoft – Phần mềm Quản lý Bán hàng POS, Kho & Hệ thống SaaS",
    template: "%s | NhatSoft",
  },

  description:
    "NhatSoft cung cấp phần mềm quản lý bán hàng NhatSoft POS F&B, Quản lý Kho Offline/Cloud và phát triển hệ thống Web, nền tảng SaaS doanh nghiệp theo nhu cầu thực tế.",

  alternates: {
    canonical: "https://nhatsoft.com",
  },

  keywords: [
    "NhatSoft",
    "NhatSoft POS",
    "phần mềm quản lý bán hàng",
    "phần mềm quán cà phê",
    "phần mềm quản lý kho",
    "phát triển phần mềm",
    "hệ thống SaaS",
    ".NET 8",
    "React",
    "Next.js",
    "PostgreSQL",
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

  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://nhatsoft.com",
    title: "NhatSoft – Phần mềm Quản lý Bán hàng POS, Kho & Hệ thống SaaS",
    description:
      "Giải pháp phần mềm thực chiến cho quán F&B, kho vật tư và hệ thống Web doanh nghiệp.",
    siteName: "NhatSoft",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "NhatSoft – Phần mềm Quản lý Bán hàng POS, Kho & Hệ thống SaaS",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NhatSoft – Phần mềm Quản lý Bán hàng POS, Kho & Hệ thống SaaS",
    description:
      "Giải pháp phần mềm thực chiến cho quán F&B, kho vật tư và hệ thống Web doanh nghiệp.",
    images: ["/opengraph-image.png"],
  },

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-[15px] leading-relaxed text-slate-800 antialiased selection:bg-brand-600 selection:text-white">
        <UtmCaptureTracker />
        <Header />
        <main className="flex flex-grow flex-col">{children}</main>
        <Footer />
        <FloatingZaloCta />
      </body>
    </html>
  );
}