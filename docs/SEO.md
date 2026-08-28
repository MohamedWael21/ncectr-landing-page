# SEO Implementation Guide

This document describes the SEO setup for the NCECTR landing page and the steps to complete after deployment.

## Overview

The site is a single-page Arabic (RTL) landing page at `/`. SEO is implemented using the Next.js Metadata API, dynamic `robots.txt`, `sitemap.xml`, Open Graph images, Twitter cards, and Schema.org JSON-LD structured data.

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes (production)** | Canonical URL, OG URL, sitemap, robots.txt, JSON-LD |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity CMS project |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Sanity dataset (default: `production`) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Yes | Contact form delivery |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Yes | Contact form template |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Yes | EmailJS public key |

Copy `.env.example` to `.env.local` and fill in values before deploying.

### Production Domain Setup

Set `NEXT_PUBLIC_SITE_URL` to your production domain **without a trailing slash**:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.edu.eg
```

This value drives:

- `metadataBase` and canonical URL
- Open Graph `og:url`
- `/sitemap.xml` entries
- `/robots.txt` sitemap reference
- JSON-LD `url` and `logo` fields

Do not hard-code temporary Vercel preview URLs in source code.

## File Locations

| File | Route / Location | Purpose |
|---|---|---|
| `src/lib/seo.ts` | — | Shared metadata constants |
| `src/lib/site-url.ts` | — | `NEXT_PUBLIC_SITE_URL` helper |
| `src/app/(site)/layout.tsx` | — | Root metadata export |
| `src/app/robots.ts` | `/robots.txt` | Crawl rules |
| `src/app/sitemap.ts` | `/sitemap.xml` | URL discovery |
| `public/og-image.svg` | `/og-image.svg` | OG/Twitter image (1200×630) |
| `src/app/(site)/icon.tsx` | `/icon` | Favicon |
| `src/app/(site)/apple-icon.tsx` | `/apple-icon` | Apple touch icon |
| `src/components/seo/json-ld.tsx` | Homepage body | Organization structured data |
| `src/app/studio/layout.tsx` | `/studio` | `noindex` for Sanity Studio |

## Metadata

- **Title:** `المركز القومي لبحوث السموم البيئية والسريرية | جامعة القاهرة`
- **Description:** Arabic institutional description (see `src/lib/seo.ts`)
- **Language:** `lang="ar"` / `dir="rtl"`
- **Open Graph locale:** `ar_EG`
- **Twitter card:** `summary_large_image`
- No `keywords` meta tag (intentionally omitted to avoid keyword stuffing)

## Structured Data

Homepage includes JSON-LD (`MedicalOrganization`) with:

- Organization name and alternate names
- Website URL (from `NEXT_PUBLIC_SITE_URL`)
- Logo URL
- Telephone: `+20 2 23647545`
- Address: قصر العيني – كلية الطب، المنيل، القاهرة، 11956، مصر
- Parent organization: جامعة القاهرة / كلية الطب

No invented social profiles, opening hours, ratings, or email addresses are included.

## Crawlability

| Path | Indexed? |
|---|---|
| `/` | Yes |
| `/studio/` | No (`robots: noindex`) |
| `/api/` | Disallowed in robots.txt |

## Heading Hierarchy

- **H1:** Organization name in Hero (`#home`)
- **H2:** Section headings — عن المركز, خدماتنا, التدريب, تواصل معنا

## Google Search Console Setup

1. Deploy the website with `NEXT_PUBLIC_SITE_URL` set to the production domain.
2. Confirm HTTPS works.
3. Verify `/robots.txt` allows `/` and references the sitemap.
4. Verify `/sitemap.xml` lists the production homepage URL.
5. Open [Google Search Console](https://search.google.com/search-console).
6. Add and verify the production property (domain or URL prefix).
7. Submit `/sitemap.xml`.
8. Use URL Inspection on the homepage.
9. Request indexing if appropriate.
10. Validate structured data with [Google Rich Results Test](https://search.google.com/test/rich-results).
11. Test Open Graph previews (e.g. [opengraph.xyz](https://www.opengraph.xyz/)).
12. Test the contact form end-to-end.
13. Test on mobile devices.

> SEO improvements help search engines discover and understand the site, but they do not guarantee any specific ranking position.

## Post-Deployment Checklist

1. Deploy the website.
2. Confirm HTTPS works.
3. Confirm `/robots.txt`.
4. Confirm `/sitemap.xml`.
5. Confirm canonical URL uses the real domain.
6. Open Google Search Console.
7. Add/verify the production property.
8. Submit `/sitemap.xml`.
9. Use URL Inspection for the homepage.
10. Request indexing if appropriate.
11. Check that Google can crawl the page.
12. Test the structured data.
13. Test Open Graph/social sharing.
14. Test the contact form.
15. Test the website on mobile.

## Replacing Placeholder Assets

- **Favicon / Apple icon:** Replace `src/app/(site)/icon.tsx` and `apple-icon.tsx`, or add static files to `public/`.
- **OG image:** Replace `public/og-image.svg` with a final PNG/JPG (1200×630) and update `src/lib/seo.ts` if the filename changes.
