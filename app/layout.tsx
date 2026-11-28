import type { Metadata } from "next";
import "./globals.css";
import { googleVerification, siteOrigin } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Godson Social Service Society",
  description: "Care, education and community. Together for a brighter tomorrow.",
  verification: { google: googleVerification },
  icons: {
    icon: "/media/godson-logo.jpeg",
    shortcut: "/media/godson-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Organization',
          '@id': `${siteOrigin}/#organization`, name: 'Godson Social Service Society',
          url: siteOrigin, logo: `${siteOrigin}/media/godson-logo.jpeg`,
          sameAs: ['https://www.instagram.com/godsonsocialservicesociety/', 'https://www.facebook.com/profile.php?id=61596722472543', 'https://www.linkedin.com/in/godsonsocialservicesociety/'],
        }).replaceAll('<', '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
