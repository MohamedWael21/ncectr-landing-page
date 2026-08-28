import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const SEO_TITLE =
  "المركز القومي لبحوث السموم البيئية والسريرية | جامعة القاهرة";

export const SEO_DESCRIPTION =
  "الموقع الرسمي للمركز القومي لبحوث السموم البيئية والسريرية بكلية الطب – جامعة القاهرة، للتعريف بخدمات المركز وبرامجه التدريبية وطرق التواصل.";

export const OG_SITE_NAME =
  "المركز القومي لبحوث السموم البيئية والسريرية – جامعة القاهرة";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SEO_TITLE,
    template: `%s | ${SITE_CONFIG.shortNameAr}`,
  },
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: siteUrl,
    siteName: OG_SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.nameAr,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
};
