import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { businessConfig } from "@/config/business";
import { buildLocalBusinessJsonLd, seoMeta } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06274B",
};

export const metadata: Metadata = {
  title: seoMeta.title,
  description: seoMeta.description,
  keywords: seoMeta.keywords,
  metadataBase: new URL(businessConfig.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_IN",
    title: seoMeta.title,
    description: seoMeta.description,
    siteName: businessConfig.name,
    images: [
      {
        url: "/images/seo/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${businessConfig.name} — ${businessConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoMeta.title,
    description: seoMeta.description,
    images: ["/images/seo/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
