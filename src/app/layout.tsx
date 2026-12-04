import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildOrganizationSchema, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vimal Tech SEO Services | Technical SEO & Organic Growth",
    template: "%s | Vimal Tech SEO Services",
  },
  description:
    "Vimal Tech helps businesses improve their search visibility through technical SEO, on-page optimization, local SEO and strategic website improvements.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: "Vimal Tech SEO Services | Technical SEO & Organic Growth",
    description:
      "Vimal Tech helps businesses improve their search visibility through technical SEO, on-page optimization, local SEO and strategic website improvements.",
    url: `${SITE_URL}/`,
    siteName: "Vimal Tech SEO Services",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[var(--color-text-main)]">
        <JsonLd data={buildOrganizationSchema()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
