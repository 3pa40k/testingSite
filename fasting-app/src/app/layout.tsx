import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientWrapper from "@/components/ClientWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "FastingPro - Лучшее приложение для интервального голодания",
  description: "Революционное приложение для интервального голодания. Достигайте ваших целей в здоровье и фитнесе с научно обоснованными методами.",
  keywords: "интервальное голодание, здоровье, фитнес, похудение, диета",
  authors: [{ name: "FastingPro Team" }],
  openGraph: {
    title: "FastingPro - Лучшее приложение для интервального голодания",
    description: "Революционное приложение для интервального голодания",
    type: "website",
    locale: "ru_RU",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} ${playfairDisplay.variable} ${poppins.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ClientWrapper>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ClientWrapper>
      </body>
    </html>
  );
}
