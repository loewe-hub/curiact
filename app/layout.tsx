import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { brand } from "@/config/brand";
import "./globals.css";

// Link previews (Google, LinkedIn, WhatsApp): line and recipe from positioning.md (2 Dec 2026).
const TITLE = `${brand.name}: use your AI to have a real say in your health decisions`;
const DESCRIPTION =
  "Free weekly newsletter on preventive health: 1 topic and 1 prompt for the AI you already use, every Wednesday. Plus open guides to your blood test.";

export const metadata: Metadata = {
  metadataBase: new URL("https://curiact.com"),
  title: { default: TITLE, template: `%s · ${brand.name}` },
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: brand.name, url: "/", title: TITLE, description: DESCRIPTION, locale: "en_GB" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
