import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Godson Social Service Society",
  description: "Care, education and community. Together for a brighter tomorrow.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
