import type { Metadata } from "next";
import { Geist_Mono, Inter, Playfair_Display } from "next/font/google";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_CONFIG.brand.fullName} | Full-Stack & Python Developer`,
  description: PORTFOLIO_CONFIG.personal.introduction,
  keywords: [
    "Karri Mohan Vamsi Reddy",
    "Full-Stack Developer",
    "Python Developer",
    "Computer Science Engineering",
    "React.js",
    "Next.js",
    "MERN Stack",
    "Software Engineer Portfolio",
    "Aditya University",
  ],
  authors: [{ name: PORTFOLIO_CONFIG.brand.fullName }],
  openGraph: {
    title: `${PORTFOLIO_CONFIG.brand.fullName} — Developer Portfolio`,
    description: PORTFOLIO_CONFIG.personal.headline,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_CONFIG.brand.fullName} — Developer Portfolio`,
    description: PORTFOLIO_CONFIG.personal.headline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary selection:bg-gold-light/40 selection:text-navy-deep">
        {children}
      </body>
    </html>
  );
}
