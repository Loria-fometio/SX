import type { Metadata } from "next";
import { Cabin, Poppins, Source_Serif_4 } from "next/font/google";
import { LanguageProvider } from "../component/language-provider";
import ScrollReveal from "../component/scroll-reveal";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Brand typography: humanist sans for text, strong serif for headings
const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cabin",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Strategix Africa | Conseil & Formation",
  description:
    "Cabinet de conseil et de formation en stratégie d'entreprise en Afrique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} ${cabin.variable} ${sourceSerif.variable}`}>
      <body>
        <ScrollReveal />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}