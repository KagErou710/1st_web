import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IntroLoader from "../components/IntroLoader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WEB & SYSTEM GLOBAL | Premium Web Agency (Japan & Thailand)",
  description: "手の届く価格で、高品質なWebソリューションを。SEO・セキュリティ・多言語対応を備えたホームページ制作・システム開発サービス。",
  metadataBase: new URL("https://websystem-th.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WEB & SYSTEM GLOBAL | Premium Web Agency",
    description: "High-performance websites and customized web systems built with modern stacks (Next.js, Tailwind CSS). Supporting English, Japanese, and Thai with built-in SEO and enterprise-grade security.",
    url: "https://websystem-th.com",
    siteName: "WEB & SYSTEM GLOBAL",
    locale: "ja_JP",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoJp.variable} ${notoThai.variable} h-full antialiased font-sans`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-navy-dark text-slate-bright">
        <LanguageProvider>
          <IntroLoader />
          <Header />
          <main className="flex-grow pt-[72px]">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
