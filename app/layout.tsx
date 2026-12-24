import type { Metadata } from "next";
import { Geist, Instrument_Serif, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site-data";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-geist",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.metaTitle,
  description: SITE.metaDescription,
  openGraph: {
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geist.variable} ${pinyonScript.variable}`}
    >
      <body className="antialiased bg-[#f1eae0] text-[#2a231e] selection:bg-[#837463] selection:text-[#f4f0e8]">
        {children}
      </body>
    </html>
  );
}
