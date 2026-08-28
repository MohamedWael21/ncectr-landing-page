"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NavigationData, NavItemData } from "@/types/landing";
import { getDynamicIcon } from "@/lib/icon-map";
import { urlForImage } from "@/sanity/lib/image";
import { SITE_CONFIG } from "@/lib/constants";

interface NavbarProps {
  data?: NavigationData;
}

const DEFAULT_NAV_ITEMS: NavItemData[] = [
  { title: "الرئيسية", href: "#home", icon: "home", isVisible: true, order: 1 },
  { title: "عن المركز", href: "#about", icon: "info", isVisible: true, order: 2 },
  { title: "الخدمات", href: "#services", icon: "briefcase", isVisible: true, order: 3 },
  { title: "التدريب", href: "#training", icon: "graduation-cap", isVisible: true, order: 4 },
  { title: "تواصل معنا", href: "#contact", icon: "phone", isVisible: true, order: 5 },
];

function isStatisticsNavItem(item: NavItemData): boolean {
  return item.href === "#statistics" || item.title === "الإحصائيات";
}

export function Navbar({ data }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Use Sanity data or default fallbacks
  const brandName = data?.brandName || SITE_CONFIG.nameAr;
  const brandSubtitle = data?.brandSubtitle || SITE_CONFIG.universityAr;
  const ctaLabel = data?.cta?.label || "تواصل معنا";
  const ctaHref = data?.cta?.href || "#contact";

  const logoUrl = data?.logo ? urlForImage(data.logo)?.url() : null;
  const logoAlt = data?.logo?.alt || `${brandName} - ${brandSubtitle}`;

  const rawItems = data?.items && data.items.length > 0 ? data.items : DEFAULT_NAV_ITEMS;

  const sortedItems = [...rawItems]
    .filter((item) => item.isVisible !== false && !isStatisticsNavItem(item))
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 bg-[#0B0C0E] border-b border-[#22252A] ${isScrolled ? "py-3 shadow-md" : "py-4"
        }`}
    >
      <Container className="flex items-center justify-between gap-1 sm:gap-4">
        {/* Brand Area */}
        <Link
          href="#home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-md p-1"
          aria-label={`${brandName} - ${brandSubtitle}`}
        >
          {/* Logo image or icon */}
          {logoUrl ? (
            <div className="relative w-9 h-9 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-white p-1 shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0 flex items-center justify-center">
              <Image
                src={logoUrl}
                alt={logoAlt}
                width={52}
                height={52}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-white/10 text-white flex items-center justify-center border border-white/15 shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0">
              <svg
                className="w-5 h-5 sm:w-7 sm:h-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10m-5-5h10" />
              </svg>
            </div>
          )}

          {/* Brand text — abbreviated on xs, full on sm+ */}
          <div className="flex flex-col text-right min-w-0">
            <span className="text-small sm:text-body-medium font-bold text-white leading-tight group-hover:text-slate-300 transition-colors truncate max-w-[160px] sm:max-w-none">
              <span className="hidden sm:inline">{brandName}</span>
              <span className="sm:hidden">{SITE_CONFIG.shortNameAr}</span>
            </span>
            <span className="hidden sm:block text-small text-slate-400 font-normal leading-tight">
              {brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 2xl:gap-2" aria-label="القائمة الرئيسية">
          {sortedItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="px-3.5 py-2 text-small font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Button (Stark White on Pitch Black Header) */}
        <div className="hidden xl:flex items-center">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 px-4.5 py-2 text-small font-bold text-[#0B0C0E] bg-white hover:bg-slate-100 rounded-md transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 active:scale-[0.98]"
          >
            <span>{ctaLabel}</span>
            <ArrowLeft className="w-4 h-4 text-[#0B0C0E]" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 cursor-pointer shrink-0"
          style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة الرئيسية"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </Container>

      {/* Mobile Overlay Menu Drawer — conditionally rendered so it is fully
          removed from the DOM (and touch hit-tree) when closed. This avoids
          the iOS Safari / Android WebView bug where invisible overlays with
          `pointer-events-none` still intercept taps on elements beneath them. */}
      {mobileMenuOpen && (
        <div
          className="xl:hidden absolute top-full right-0 left-0 h-[calc(100dvh-100%)] z-40 bg-[#0B0C0E]/98 border-b border-[#22252A] shadow-xl flex flex-col justify-between p-6 overflow-y-auto"
          style={{ animation: "menuSlideIn 0.2s ease-out" }}
        >
          <nav className="flex flex-col gap-2" aria-label="قائمة الهاتف">
            {sortedItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-body-medium font-semibold text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors duration-150 border-b border-white/5 last:border-none"
              >
                {item.icon && (
                  <span className="text-slate-400">
                    {getDynamicIcon(item.icon, { className: "w-5 h-5" })}
                  </span>
                )}
                <span>{item.title}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 pt-4 border-t border-white/10 shrink-0">
            <Link
              href={ctaHref}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-3 text-body-medium font-bold text-[#0B0C0E] bg-white hover:bg-slate-100 rounded-md transition-colors shadow-md text-center"
            >
              <span>{ctaLabel}</span>
              <ArrowLeft className="w-4 h-4 text-[#0B0C0E]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
