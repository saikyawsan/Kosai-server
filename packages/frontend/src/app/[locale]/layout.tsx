import type { Metadata } from "next";
import { Noto_Sans_Myanmar, Inter } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import "./globals.css";

const noto_sans_myanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  variable: '--font-noto-sans-myanmar',
});

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Myanmar Astrology Prediction",
  description: "Astrology predictions based on Myanmar astrological systems.",
};

export default async function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${noto_sans_myanmar.variable} ${inter.variable} font-sans bg-starry-gradient text-neutral`}>
        <NextIntlClientProvider messages={messages}>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
