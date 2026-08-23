"use client";

import React, { useState, ElementType } from "react";
import {
  Stethoscope,
  FlaskConical,
  GraduationCap,
  Megaphone,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { ServicesData, ServiceItem } from "@/types/landing";

// ─── Icon registry ────────────────────────────────────────────────────────────
// Only named, trusted identifiers map to actual components.
// Unknown identifiers fall back to MessagesSquare.
const ICON_MAP: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  "flask-conical": FlaskConical,
  "graduation-cap": GraduationCap,
  megaphone: Megaphone,
  "messages-square": MessagesSquare,
};

function getIcon(id: string): LucideIcon {
  return ICON_MAP[id] ?? MessagesSquare;
}

// ─── Default fallback data (if Sanity returns null) ───────────────────────────
const DEFAULT_DATA: ServicesData = {
  eyebrow: "خدمات المركز",
  title: "خدمات متخصصة لدعم رعاية حالات التسمم والبحث والتدريب",
  description:
    "يقدم المركز مجموعة متكاملة من الخدمات الطبية والمعملية والتدريبية والاستشارية، إلى جانب دوره في خدمة المجتمع والتوعية بمخاطر السموم.",
  items: [
    {
      _key: "svc-1",
      title: "الخدمات الطبية والعلاجية",
      description:
        "استقبال جميع أنواع حالات التسمم الحادة، بما في ذلك حالات التسمم الدوائي والكيميائي والبيولوجي وحالات التسمم الناتجة عن لدغات الثعابين والعقارب، مع توفير الرعاية والعلاج المناسبين للحالات التي تستدعي المتابعة أو الحجز.",
      icon: "stethoscope",
      order: 1,
      isVisible: true,
    },
    {
      _key: "svc-2",
      title: "الخدمات المعملية",
      description:
        "توفير الفحوصات المعملية وخدمات الكشف عن الأدوية والمواد السامة للمرضى، بالإضافة إلى تقديم الخدمات المعملية للجهات والمؤسسات والشركات المتعاقدة.",
      icon: "flask-conical",
      order: 2,
      isVisible: true,
    },
    {
      _key: "svc-3",
      title: "خدمات التدريب",
      description:
        "تقديم دورات تدريبية في مجال السموم الإكلينيكية والمعملية تستهدف العاملين في المجال الطبي والطلاب في التخصصات ذات الصلة، بالتعاون مع جامعة القاهرة ووزارة الصحة ومؤسسات بحثية وتعليمية أخرى.",
      icon: "graduation-cap",
      order: 3,
      isVisible: true,
    },
    {
      _key: "svc-4",
      title: "خدمة المجتمع والتوعية",
      description:
        "المساهمة في خدمة المجتمع والتوعية بمخاطر السموم والوقاية منها، بما يدعم نشر المعرفة المتعلقة بالتعامل الآمن مع مصادر التسمم.",
      icon: "megaphone",
      order: 4,
      isVisible: true,
    },
    {
      _key: "svc-5",
      title: "الاستشارات الفنية",
      description:
        "تقديم الاستشارات الفنية المتخصصة في مجال السموم ضمن الخدمات التي يقدمها المركز للجهات والفئات المستفيدة.",
      icon: "messages-square",
      order: 5,
      isVisible: true,
    },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function padOrder(n: number): string {
  return String(n).padStart(2, "0");
}

// ─── Service row component ────────────────────────────────────────────────────
interface ServiceRowProps {
  item: ServiceItem;
  // The icon component is resolved outside and passed in to satisfy the
  // react-hooks/static-components rule (no component creation inside render).
  IconComponent: ElementType;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

function ServiceRow({
  item,
  IconComponent,
  isActive,
  onActivate,
  onDeactivate,
}: ServiceRowProps) {
  return (
    <div
      role="article"
      aria-label={item.title}
      className="services-row"
      data-active={isActive}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      tabIndex={0}
    >
      {/* Active accent line (start edge — right in RTL) */}
      <span className="services-row__accent" aria-hidden="true" />

      <div className="services-row__inner">
        {/* Ordinal */}
        <span className="services-row__ordinal" aria-hidden="true">
          {padOrder(item.order)}
        </span>

        {/* Icon container */}
        <div className="services-row__icon-wrap" aria-hidden="true">
          <IconComponent className="services-row__icon" strokeWidth={1.5} />
        </div>

        {/* Text */}
        <div className="services-row__text">
          <h3 className="services-row__title">{item.title}</h3>
          <p className="services-row__desc">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Services section ────────────────────────────────────────────────────
interface ServicesProps {
  data?: ServicesData;
}

export function Services({ data }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const eyebrow = data?.eyebrow || DEFAULT_DATA.eyebrow;
  const title = data?.title || DEFAULT_DATA.title;
  const description = data?.description || DEFAULT_DATA.description;

  // Sort by order, filter visible only
  const rawItems =
    data?.items && data.items.length > 0 ? data.items : DEFAULT_DATA.items!;
  const visibleItems = [...rawItems]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => a.order - b.order);

  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <div className="services-container">
        {/* ── Two-column asymmetric layout ── */}
        <div className="services-layout">

          {/* ── Left (RTL: right) — Sticky intro column ── */}
          <aside className="services-intro" aria-label="مقدمة قسم الخدمات">
            <div className="services-intro__inner">
              {/* Eyebrow */}
              <p className="services-intro__eyebrow" aria-label="وصف القسم">
                <span className="services-intro__eyebrow-line" aria-hidden="true" />
                {eyebrow}
              </p>

              {/* Heading */}
              <h2 id="services-heading" className="services-intro__title">
                {title}
              </h2>

              {/* Description */}
              <p className="services-intro__desc">{description}</p>

              {/* Service count indicator */}
              <div className="services-intro__meta" aria-hidden="true">
                <span className="services-intro__meta-count">
                  {visibleItems.length}
                </span>
                <span className="services-intro__meta-label">
                  محاور خدمية
                </span>
              </div>
            </div>
          </aside>

          {/* ── Right (RTL: left) — Service ledger ── */}
          <div
            className="services-ledger"
            role="list"
            aria-label="قائمة خدمات المركز"
          >
            {/* Top rule */}
            <div className="services-ledger__top-rule" aria-hidden="true">
              <span className="services-ledger__top-rule-label">
                خدمات المركز
              </span>
              <span className="services-ledger__top-rule-line" />
            </div>

            {/* Service rows */}
            {visibleItems.map((item, index) => (
              <ServiceRow
                key={item._key}
                item={item}
                IconComponent={getIcon(item.icon)}
                isActive={activeIndex === index}
                onActivate={() => setActiveIndex(index)}
                onDeactivate={() => setActiveIndex(null)}
              />
            ))}

            {/* Bottom rule */}
            <div className="services-ledger__bottom-rule" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* ── Scoped styles ── */}
      <style>{`
        /* ─────────────────────────────────────────────────────────────
           Section shell
        ───────────────────────────────────────────────────────────── */
        .services-section {
          position: relative;
          padding: 5rem 0 6rem;
          background-color: #0B0C0E;
          overflow: hidden;
        }

        /* Subtle halftone-like dot field — purely CSS, no images */
        .services-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px
          );
          background-size: 28px 28px;
          pointer-events: none;
        }

        /* Start-edge accent glow */
        .services-section::after {
          content: "";
          position: absolute;
          top: 0;
          inset-inline-start: 0;
          width: 1px;
          height: 100%;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(255,255,255,0.1) 30%,
            rgba(255,255,255,0.18) 55%,
            rgba(255,255,255,0.06) 80%,
            transparent 100%
          );
          pointer-events: none;
        }

        .services-container {
          position: relative;
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 0.75rem;
        }

        @media (min-width: 400px) {
          .services-container { padding: 0 1.25rem; }
        }
        @media (min-width: 640px) {
          .services-container { padding: 0 2rem; }
        }
        @media (min-width: 1024px) {
          .services-container { padding: 0 3rem; }
          .services-section { padding: 7rem 0 8rem; }
        }

        /* ─────────────────────────────────────────────────────────────
           Two-column layout
        ───────────────────────────────────────────────────────────── */
        .services-layout {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
        }

        @media (min-width: 1024px) {
          .services-layout {
            display: grid;
            grid-template-columns: 1fr 1.55fr;
            gap: 5rem;
            align-items: start;
          }
        }

        /* ─────────────────────────────────────────────────────────────
           Intro column
        ───────────────────────────────────────────────────────────── */
        @media (min-width: 1024px) {
          .services-intro {
            position: sticky;
            top: 7rem;
          }
        }

        .services-intro__inner {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Eyebrow */
        .services-intro__eyebrow {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.38);
          margin: 0;
        }

        .services-intro__eyebrow-line {
          display: block;
          width: 2rem;
          height: 1px;
          background-color: rgba(255, 255, 255, 0.22);
          flex-shrink: 0;
        }

        /* Title */
        .services-intro__title {
          font-size: clamp(1.5rem, 3.5vw, 2.1rem);
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0;
        }

        /* Description */
        .services-intro__desc {
          font-size: 0.9375rem;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.52);
          margin: 0;
          border-inline-start: 2px solid rgba(255,255,255,0.12);
          padding-inline-start: 1rem;
        }

        /* Meta count */
        .services-intro__meta {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .services-intro__meta-count {
          font-size: 2.25rem;
          font-weight: 800;
          line-height: 1;
          color: rgba(255, 255, 255, 0.08);
          letter-spacing: -0.03em;
          font-variant-numeric: tabular-nums;
        }

        .services-intro__meta-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.22);
          letter-spacing: 0.06em;
        }

        /* ─────────────────────────────────────────────────────────────
           Ledger (service list)
        ───────────────────────────────────────────────────────────── */
        .services-ledger {
          display: flex;
          flex-direction: column;
        }

        .services-ledger__top-rule {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .services-ledger__top-rule-label {
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.2);
          white-space: nowrap;
          flex-shrink: 0;
        }

        .services-ledger__top-rule-line {
          display: block;
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.06);
        }

        .services-ledger__bottom-rule {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-top: 0;
        }

        /* ─────────────────────────────────────────────────────────────
           Service row
        ───────────────────────────────────────────────────────────── */
        .services-row {
          position: relative;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          cursor: default;
          outline: none;
          transition: background-color 0.2s ease;
        }

        .services-row:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.5);
          outline-offset: -2px;
          border-radius: 2px;
        }

        /* Accent bar — start edge (right in RTL) */
        .services-row__accent {
          position: absolute;
          inset-block: 0;
          inset-inline-start: 0;
          width: 2px;
          background-color: #FFFFFF;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 0 1px 1px 0;
        }

        .services-row[data-active="true"] {
          background-color: rgba(255, 255, 255, 0.032);
        }

        .services-row[data-active="true"] .services-row__accent {
          transform: scaleY(1);
        }

        /* Row inner layout — tightest on 320px screens */
        .services-row__inner {
          display: grid;
          grid-template-columns: 1.75rem 2.25rem 1fr;
          align-items: start;
          gap: 0 0.5rem;
          padding: 1.25rem 0.75rem 1.25rem 0.75rem;
        }

        @media (min-width: 400px) {
          .services-row__inner {
            grid-template-columns: 2.25rem 2.5rem 1fr;
            gap: 0 0.875rem;
            padding: 1.375rem 1rem 1.375rem 0.875rem;
          }
        }

        @media (min-width: 640px) {
          .services-row__inner {
            grid-template-columns: 3rem 3rem 1fr;
            gap: 0 1.5rem;
            padding: 1.75rem 1.5rem 1.75rem 1.25rem;
          }
        }

        /* Ordinal number */
        .services-row__ordinal {
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: rgba(255, 255, 255, 0.18);
          line-height: 1;
          padding-top: 0.25rem;
          font-variant-numeric: tabular-nums;
          transition: color 0.18s ease;
        }

        .services-row[data-active="true"] .services-row__ordinal {
          color: rgba(255, 255, 255, 0.55);
        }

        /* Icon container */
        .services-row__icon-wrap {
          width: 2.5rem;
          height: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          background-color: rgba(255, 255, 255, 0.04);
          flex-shrink: 0;
          transition:
            border-color 0.2s ease,
            background-color 0.2s ease,
            transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @media (min-width: 640px) {
          .services-row__icon-wrap {
            width: 2.75rem;
            height: 2.75rem;
          }
        }

        .services-row[data-active="true"] .services-row__icon-wrap {
          border-color: rgba(255, 255, 255, 0.25);
          background-color: rgba(255, 255, 255, 0.08);
          transform: translateY(-1px);
        }

        .services-row__icon {
          width: 1rem;
          height: 1rem;
          color: rgba(255, 255, 255, 0.55);
          transition: color 0.2s ease;
          flex-shrink: 0;
        }

        @media (min-width: 640px) {
          .services-row__icon {
            width: 1.125rem;
            height: 1.125rem;
          }
        }

        .services-row[data-active="true"] .services-row__icon {
          color: rgba(255, 255, 255, 0.92);
        }

        /* Text */
        .services-row__text {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 0;
        }

        .services-row__title {
          font-size: 0.9375rem;
          font-weight: 700;
          line-height: 1.3;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
          transition: color 0.18s ease;
        }

        @media (min-width: 640px) {
          .services-row__title {
            font-size: 1rem;
          }
        }

        .services-row[data-active="true"] .services-row__title {
          color: #FFFFFF;
        }

        .services-row__desc {
          font-size: 0.84375rem;
          line-height: 1.72;
          color: rgba(255, 255, 255, 0.38);
          margin: 0;
          transition: color 0.18s ease;
        }

        .services-row[data-active="true"] .services-row__desc {
          color: rgba(255, 255, 255, 0.6);
        }

        /* ─────────────────────────────────────────────────────────────
           Reduced-motion overrides
        ───────────────────────────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce) {
          .services-row,
          .services-row__accent,
          .services-row__icon-wrap,
          .services-row__icon,
          .services-row__ordinal,
          .services-row__title,
          .services-row__desc {
            transition: none;
          }

          .services-row__icon-wrap {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
