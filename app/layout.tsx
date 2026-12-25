import type { Metadata, Viewport } from "next";
import Chrome from "@/components/Chrome";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/components/Store";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Homes and land in Nigeria and the US`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, images: [{ url: "/brand/share.jpg", width: 1200, height: 630 }] },
  robots: site.launched ? undefined : { index: false, follow: false },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0a1033", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/viaoda-libre-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/ysabeau-office-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <StoreProvider><Chrome /><main id="main">{children}</main><Footer /></StoreProvider>
      </body>
    </html>
  );
}
