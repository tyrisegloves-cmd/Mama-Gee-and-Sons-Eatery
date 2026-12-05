import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LoadingScreen } from "@/components/loading-screen";
import { SiteShell } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"], display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mamageeandsons.com"),
  title: { default: "Mama Gee and Sons Eatery | Authentic Ghanaian Cuisine in Accra", template: "%s | Mama Gee and Sons Eatery" },
  description: "Authentic Ghanaian dining in the heart of Osu, Accra. Mama Gee's celebrated home-style recipes, firewood jollof, fresh tilapia, and rich traditional soups.",
  keywords: ["Mama Gee and Sons Eatery", "Ghanaian restaurant", "Accra eatery", "Osu restaurant", "jollof rice", "Ghana food"],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo-circle.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Mama Gee and Sons Eatery",
    description: "Mama Gee's celebrated Ghanaian recipes, served with love and pride.",
    type: "website",
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} font-[family-name:var(--font-sans)] antialiased`}>
        <ThemeProvider>
          <LoadingScreen />
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
