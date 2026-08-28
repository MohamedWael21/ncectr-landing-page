import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroData } from "@/types/landing";
import { urlForImage } from "@/sanity/lib/image";
import { SITE_CONFIG } from "@/lib/constants";

interface HeroProps {
  data?: HeroData;
}

/* ─── Fallback placeholder logos (SVG data-URIs) ──────────────────────────── */
const FALLBACK_LOGOS = [
  {
    _key: "fallback-1",
    alt: "جامعة القاهرة",
    url: null,
    svgFallback: (
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
        <rect width="80" height="80" rx="8" fill="white" fillOpacity="0.08" />
        <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle" fontSize="9" fill="white" fillOpacity="0.7" fontFamily="Cairo, sans-serif">جامعة القاهرة</text>
      </svg>
    ),
  },
  {
    _key: "fallback-2",
    alt: "وزارة الصحة",
    url: null,
    svgFallback: (
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
        <rect width="80" height="80" rx="8" fill="white" fillOpacity="0.08" />
        <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle" fontSize="9" fill="white" fillOpacity="0.7" fontFamily="Cairo, sans-serif">وزارة الصحة</text>
      </svg>
    ),
  },
  {
    _key: "fallback-3",
    alt: "WHO",
    url: null,
    svgFallback: (
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
        <rect width="80" height="80" rx="8" fill="white" fillOpacity="0.08" />
        <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle" fontSize="10" fill="white" fillOpacity="0.7" fontFamily="Cairo, sans-serif">WHO</text>
      </svg>
    ),
  },
];

export function Hero({ data }: HeroProps) {
  const tagline =
    data?.title || "خبرة متخصصة في مواجهة مخاطر السموم وحماية المجتمع";
  const description =
    data?.description ||
    "نقدم خدمات متخصصة في التعامل مع حالات التسمم الحادة، والفحوصات المعملية، والتدريب والبحث العلمي في مجال السموم البيئية والسريرية.";

  const primaryCtaLabel = data?.primaryCta?.label || "استكشف خدماتنا";
  const primaryCtaHref = data?.primaryCta?.href || "#services";
  const secondaryCtaLabel = data?.secondaryCta?.label || "تعرف على المركز";
  const secondaryCtaHref = data?.secondaryCta?.href || "#about";

  /* ── Background Image ──────────────────────────────────────────────────── */
  const bgImageUrl = data?.image ? urlForImage(data.image)?.url() : null;
  const imageAlt = data?.image?.alt || `${SITE_CONFIG.nameAr} - ${SITE_CONFIG.universityAr}`;

  /* ── Logos ─────────────────────────────────────────────────────────────── */
  const sanityLogos = data?.logos ?? [];
  const hasLogos = sanityLogos.length > 0;

  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden"
      aria-label="القسم الرئيسي"
    >
      {/* ── Background Image Layer ──────────────────────────────────────── */}
      <div className="hero-bg absolute inset-0 pointer-events-none" aria-hidden="true">
        {bgImageUrl ? (
          <Image
            src={bgImageUrl}
            alt={imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        ) : (
          /* Fallback gradient when no image is uploaded */
          <div className="w-full h-full bg-gradient-to-br from-[#0B0C0E] via-[#161920] to-[#0D1117]" />
        )}
      </div>

      {/* ── Overlay ─────────────────────────────────────────────────────── */}
      {/*
        RTL layout: text on RIGHT, logos on LEFT.
        Gradient fades: dark-right (text backdrop) → mid-center → dark-left (logo backdrop)
      */}
      <div
        className="hero-overlay absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to left, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="hero-content relative z-10 min-h-[100svh] flex flex-col justify-center pt-28 pb-16 md:pt-36 md:pb-20">
        <Container>
          <div className="hero-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">

            {/* ── LEFT column (RTL = visually on left): Logos ────────────── */}
            <div className="hero-logos-col lg:col-span-4 flex items-center justify-center order-2 lg:order-2">
              <div className="hero-logos-wrapper flex flex-col items-center gap-5 w-full">


                {/* Logos grid:
                     mobile  → small row of 3
                     desktop → 2-col grid: top row has 2, bottom row has 1 centered */}
                <div className="hero-logos-grid
                  grid
                  grid-cols-3 gap-2
                  sm:gap-3
                  lg:grid-cols-2 lg:gap-6
                  w-full items-center justify-items-center">
                  {(hasLogos ? sanityLogos : FALLBACK_LOGOS).map((logo, idx) => {
                    const logoUrl =
                      "image" in logo
                        ? (logo as { image?: { asset?: { url?: string } }; alt?: string; _key: string }).image?.asset?.url ?? null
                        : null;
                    const altText = logo.alt || "شعار";
                    /* Third logo spans 2 cols on lg+ so it sits centered below the pair */
                    const spanClass = idx === 2 ? "lg:col-span-2 lg:justify-self-center" : "";
                    return (
                      <div
                        key={logo._key}
                        className={`hero-logo-card group relative flex items-center justify-center ${spanClass}`}
                        title={altText}
                      >
                        <div className="hero-logo-frame relative
                          w-16 h-16
                          sm:w-20 sm:h-20
                          md:w-24 md:h-24
                          lg:w-32 lg:h-32
                          xl:w-36 xl:h-36
                          rounded-2xl overflow-hidden
                          bg-white/[0.06] border border-white/[0.12]
                          backdrop-blur-sm
                          transition-all duration-300
                          group-hover:bg-white/[0.12] group-hover:border-white/25 group-hover:scale-105
                          shadow-lg
                          flex items-center justify-center">
                          {logoUrl ? (
                            <Image
                              src={logoUrl}
                              alt={altText}
                              fill
                              sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 128px, 144px"
                              className="object-contain p-2.5"
                            />
                          ) : (
                            <span className="text-[10px] sm:text-xs md:text-sm text-white/60 text-center font-cairo leading-tight px-2">
                              {altText}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Decorative vertical line connector on desktop */}
                <div
                  className="hero-logos-divider hidden lg:block w-px h-10 bg-gradient-to-b from-white/20 to-transparent mt-1"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* ── RIGHT column (RTL = visually on right): Text + CTAs ───── */}
            <div className="hero-text-col lg:col-span-8 flex flex-col items-start text-right order-1 lg:order-1">



              {/* H1 — Organization name */}
              <h1 className="text-display text-white font-extrabold tracking-tight mb-3 leading-[1.25] max-w-2xl">
                {SITE_CONFIG.nameAr}
              </h1>

              <p className="text-sm sm:text-base text-white/50 font-medium mb-4">
                كلية الطب – {SITE_CONFIG.universityAr}
              </p>

              {/* Tagline */}
              <p className="text-h2 text-white/90 font-semibold mb-5 leading-snug max-w-2xl">
                {tagline}
              </p>

              {/* Description */}
              <p className="text-body text-white/70 max-w-xl mb-8 leading-relaxed font-normal">
                {description}
              </p>

              {/* CTA Buttons */}
              <div className="hero-ctas flex flex-wrap items-center gap-4 justify-end w-full sm:w-auto">
                <Link
                  id="hero-primary-cta"
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-body-medium font-bold text-[#0B0C0E] bg-white hover:bg-[#F0F0ED] rounded-md transition-all shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98] w-full sm:w-auto"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowLeft className="w-4 h-4 text-[#0B0C0E]" />
                </Link>

                <Link
                  id="hero-secondary-cta"
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-body-medium font-bold text-white bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/50 rounded-md transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98] w-full sm:w-auto backdrop-blur-sm"
                >
                  <span>{secondaryCtaLabel}</span>
                  <ArrowUpLeft className="w-4 h-4 text-white" />
                </Link>
              </div>

            </div>
          </div>
        </Container>
      </div>

      {/* ── Bottom fade edge ────────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        aria-hidden="true"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--color-bg))",
        }}
      />
    </section>
  );
}
