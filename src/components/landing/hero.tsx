"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpLeft, ShieldCheck, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroData } from "@/types/landing";
import { urlForImage } from "@/sanity/lib/image";
import { SITE_CONFIG } from "@/lib/constants";

interface HeroProps {
  data?: HeroData;
}

export function Hero({ data }: HeroProps) {
  // Sanity data with robust fallback content strictly grounded in official sources
  const title = data?.title || "خبرة متخصصة في مواجهة مخاطر السموم وحماية المجتمع";
  const description =
    data?.description ||
    "نقدم خدمات متخصصة في التعامل مع حالات التسمم الحادة، والفحوصات المعملية، والتدريب والبحث العلمي في مجال السموم البيئية والسريرية.";

  const primaryCtaLabel = data?.primaryCta?.label || "استكشف خدماتنا";
  const primaryCtaHref = data?.primaryCta?.href || "#services";

  const secondaryCtaLabel = data?.secondaryCta?.label || "تعرف على المركز";
  const secondaryCtaHref = data?.secondaryCta?.href || "#about";

  // Handle image from Sanity if uploaded
  const sanityImageUrl = data?.image ? urlForImage(data.image)?.url() : null;
  const imageAlt = data?.image?.alt || `${SITE_CONFIG.nameAr} - ${SITE_CONFIG.universityAr}`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-background">
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `radial-gradient(var(--color-border) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Main Content Area (RTL Right) */}
          <div className="lg:col-span-7 flex flex-col items-start text-right">

            {/* Main Headline (Primary H1) */}
            <h1 className="text-display text-foreground font-extrabold tracking-tight mb-6 leading-[1.2]">
              {title}
            </h1>

            {/* Description */}
            <p className="text-body text-muted max-w-2xl mb-8 leading-relaxed font-normal">
              {description}
            </p>

            {/* High-Contrast CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-body-medium font-bold text-white bg-[#0B0C0E] hover:bg-[#1E2024] rounded-md transition-all shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] active:scale-[0.98] w-full sm:w-auto"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowLeft className="w-4 h-4 text-white" />
              </Link>

              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-body-medium font-bold text-[#0B0C0E] bg-white hover:bg-[#F0F0ED] border-2 border-[#0B0C0E] rounded-md transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] active:scale-[0.98] w-full sm:w-auto"
              >
                <span>{secondaryCtaLabel}</span>
                <ArrowUpLeft className="w-4 h-4 text-[#0B0C0E]" />
              </Link>
            </div>

          </div>

          {/* Architectural Black Visual Feature Block (RTL Left) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-[#22252A] bg-[#0B0C0E] text-white shadow-2xl p-3">

              {sanityImageUrl ? (
                /* Uploaded Sanity Image */
                <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-[#16181D] border border-white/10">
                  <Image
                    src={sanityImageUrl}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                /* Institutional Black & White Visual Placeholder */
                <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-gradient-to-br from-[#121418] via-[#0B0C0E] to-[#161920] p-6 flex flex-col justify-between border border-[#22252A]">
                  {/* Fine Geometric Framing Lines */}
                  <div className="absolute inset-4 border border-dashed border-white/10 pointer-events-none rounded-lg" />

                  {/* Top Bar inside Placeholder */}
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/10">
                      NCECTR • 2004
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]" />
                  </div>

                  {/* Center Emblem Visual */}
                  <div className="my-auto text-center z-10 px-4">
                    <div className="w-16 h-16 mx-auto rounded-xl bg-white/10 text-white flex items-center justify-center mb-4 shadow-md border border-white/20">
                      <ShieldCheck className="w-9 h-9 text-white" />
                    </div>
                    <div className="text-body-medium font-bold text-white mb-1">
                      المركز القومي لبحوث السموم
                    </div>
                    <div className="text-small text-slate-400">
                      مساحة مخصصة للصورة الرسمية للمركز (Sanity CMS)
                    </div>
                  </div>

                  {/* Bottom Subtitle inside Placeholder */}
                  <div className="z-10 flex items-center justify-between text-[12px] text-slate-400 pt-2.5 border-t border-white/10">
                    <span>جامعة القاهرة</span>
                    <span>السموم السريرية والبيئية</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
