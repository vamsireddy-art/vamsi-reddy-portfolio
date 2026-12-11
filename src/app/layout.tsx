import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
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

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('vmr-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
