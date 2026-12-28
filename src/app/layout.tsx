import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "The Beginning of Forever | Kratarth & Shreya",
  description: "An invitation to celebrate The Engagement Ceremony of Kratarth and Shreya on 26 February 2027.",
  openGraph: {
    title: "The Beginning of Forever — Kratarth & Shreya",
    description: "Please join us for The Engagement Ceremony on 26 February 2027 at Bikaner Express Hotel, Awas Vikas Colony, Mainpuri.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${sans.variable} ${devanagari.variable}`}><body>{children}</body></html>;
}
