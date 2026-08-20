import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "المركز القومي لبحوث السموم البيئية والسريرية – جامعة القاهرة",
  description: "الموقع الرسمي للمركز القومي لبحوث السموم البيئية والسريرية (NECTR) - جامعة القاهرة. تقديم خدمات الاستشارات البحثية والسريرية والتحاليل المتخصصة.",
  keywords: [
    "السموم السريرية",
    "السموم البيئية",
    "جامعة القاهرة",
    "NECTR",
    "بحوث السموم",
    "التحاليل الطبية",
  ],
  authors: [{ name: "Cairo University" }],
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable} suppressHydrationWarning>
      <body className={`${cairo.className} min-h-screen bg-background text-foreground antialiased selection:bg-accent-light selection:text-dark`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
