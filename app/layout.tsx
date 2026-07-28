import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://demo.nora-nails.example"),
  title: "Nora Nails | Voorbeeldwebsite door Sitemaat",
  description:
    "Voorbeeldwebsite van een nagelstudio, gratis gebouwd door Sitemaat.nl. Alle gegevens en foto’s zijn fictief / stockmateriaal.",
  openGraph: {
    title: "Nora Nails | Voorbeeld door Sitemaat.nl",
    description:
      "Zo kan jouw nagelstudio-website eruitzien. Een voorbeeld van Sitemaat.nl — geen echte salon.",
    locale: "nl_NL",
    type: "website",
    images: ["/nora-portrait.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
