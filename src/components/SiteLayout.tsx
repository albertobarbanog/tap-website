import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { LanguageProvider } from "@/context/LanguageContext";
import { fontVariables } from "@/fonts";
import type { Lang } from "@/lib/i18n";
import "@/app/globals.css";

// Shared document shell for the Spanish and English root layouts.
export default function SiteLayout({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={`${fontVariables} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">
        <LanguageProvider lang={lang}>
          <div id="page-root" className="flex min-h-full flex-col flex-1">
            <Header />
            <main className="flex-1 pt-[61px] md:pt-[110px]">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
