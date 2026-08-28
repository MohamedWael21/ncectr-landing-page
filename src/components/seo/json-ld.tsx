import { SITE_CONFIG } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site-url";

const ORGANIZATION_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "قصر العيني – كلية الطب، المنيل",
  addressLocality: "القاهرة",
  postalCode: "11956",
  addressCountry: "EG",
} as const;

export function OrganizationJsonLd() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: SITE_CONFIG.nameAr,
    alternateName: [SITE_CONFIG.shortNameEn, SITE_CONFIG.nameEn],
    url: siteUrl,
    logo: `${siteUrl}/icon`,
    telephone: "+20 2 23647545",
    address: ORGANIZATION_ADDRESS,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.universityAr,
      department: {
        "@type": "Organization",
        name: "كلية الطب",
      },
    },
    areaServed: {
      "@type": "Country",
      name: "مصر",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
