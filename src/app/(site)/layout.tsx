import { Cairo } from "next/font/google";
import { siteMetadata } from "@/lib/seo";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata = siteMetadata;

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable} suppressHydrationWarning>
      <body
        className={`${cairo.className} min-h-screen bg-background text-foreground antialiased selection:bg-accent-light selection:text-dark`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
