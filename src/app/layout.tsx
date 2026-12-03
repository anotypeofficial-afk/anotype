import type { Metadata } from "next";
import "./globals.css";
import { ViewportVars } from "@/components/motion/ViewportVars";
import { JSON_LD_BLOCKS } from "@/data/site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://anotype.com"),
  title: "Digital Invitations · Every Celebration | ANOTYPE",
  description:
    "Create bespoke digital wedding invitation websites with ANOTYPE. Delivered in 2 days max with 1 year hosting & personal link — from ₹599.",
  applicationName: "ANOTYPE",
  authors: [{ name: "ANOTYPE", url: "https://anotype.com" }],
  creator: "ANOTYPE",
  publisher: "ANOTYPE",
  icons: {
    icon: [
      { url: "/assets/images/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/images/misc/favicon.ico", sizes: "any" },
      { url: "/assets/images/misc/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/assets/images/misc/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/assets/images/misc/apple-touch-icon.png",
  },
  openGraph: {
    title: "Digital Invitations · Every Celebration | ANOTYPE",
    description:
      "Create bespoke digital wedding invitation websites with ANOTYPE. Delivered in 2 days max with 1 year hosting & personal link — from ₹599.",
    url: "https://anotype.com",
    siteName: "ANOTYPE",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_AU", "en_CA"],
    type: "website",
    images: [
      {
        url: "/assets/images/misc/landscape.jpg",
        width: 1200,
        height: 630,
        alt: "Digital Invitations · Every Celebration | ANOTYPE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Invitations · Every Celebration | ANOTYPE",
    description:
      "Create bespoke digital wedding invitation websites with ANOTYPE. Delivered in 2 days max with 1 year hosting & personal link — from ₹599.",
    images: ["/assets/images/misc/landscape.jpg"],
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
      suppressHydrationWarning
      className="inter_c08d0510-module__UQWquq__variable cormorant_a07f6eff-module__-OSKIq__variable playfair_display_62e2a34d-module__4K6g-a__variable lato_5c1452ca-module__h_iqNq__variable"
    >
      <body className="antialiased" suppressHydrationWarning>
        <ViewportVars />
        {children}
        {JSON_LD_BLOCKS.map((block, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
          />
        ))}
      </body>
    </html>
  );
}
