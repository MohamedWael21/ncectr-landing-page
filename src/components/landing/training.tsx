"use client";

import React, { ElementType } from "react";
import Link from "next/link";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import {
  Stethoscope,
  FlaskConical,
  GraduationCap,
  Pill,
  HeartPulse,
  BookOpen,
  ArrowLeft,
  Users,
  Building2,
  type LucideIcon,
} from "lucide-react";
import {
  TrainingData,
  TrainingProgram,
  TrainingAudience,
} from "@/types/landing";

// ─── Lucide Icon Registry ──────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  "flask-conical": FlaskConical,
  "graduation-cap": GraduationCap,
  pill: Pill,
  "heart-pulse": HeartPulse,
  "book-open": BookOpen,
};

function getTrainingIcon(id: string): LucideIcon {
  return ICON_MAP[id] ?? GraduationCap;
}

// ─── Portable Text Components ──────────────────────────────────────────────────
const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="training-intro__paragraph">
        {children}
      </p>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-white">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  },
};

// ─── Default Fallback Data ─────────────────────────────────────────────────────
const DEFAULT_TRAINING_DATA: TrainingData = {
  eyebrow: "التدريب والتعليم",
  title: "نشارك المعرفة ونبني الخبرات في مجال السموم",
  description:
    "يقدم المركز برامج تدريبية متخصصة في مجال السموم الإكلينيكية والمعملية، بما يسهم في تطوير مهارات العاملين والطلاب في المجالات الطبية والعلمية ذات الصلة.",
  introduction: [
    {
      _key: "intro-1",
      _type: "block",
      style: "normal",
      children: [
        {
          _key: "intro-1-c",
          _type: "span",
          text: "يولي المركز اهتمامًا كبيرًا بالتدريب والتعليم ونقل الخبرات المتخصصة في مجال السموم، باعتبارهما جزءًا أساسيًا من دوره العلمي والمهني.",
        },
      ],
    },
    {
      _key: "intro-2",
      _type: "block",
      style: "normal",
      children: [
        {
          _key: "intro-2-c",
          _type: "span",
          text: "ويقدم المركز دورات تدريبية في السموم الإكلينيكية والسموم المعملية، تستهدف العاملين في المجال الطبي والطلاب في التخصصات ذات الصلة، مع الاستفادة من الخبرات الأكاديمية والعملية المتوفرة لدى المركز.",
        },
      ],
    },
  ],
  programs: [
    {
      _key: "prog-1",
      title: "السموم الإكلينيكية",
      description:
        "تدريب متخصص في الجوانب الإكلينيكية للتعامل مع حالات التسمم، بما يدعم تطوير المعرفة والمهارات اللازمة للعاملين في المجال الطبي.",
      icon: "stethoscope",
      order: 1,
      isVisible: true,
    },
    {
      _key: "prog-2",
      title: "السموم المعملية",
      description:
        "تدريب متخصص في الجوانب المعملية للسموم، بما يشمل المفاهيم والمهارات المرتبطة بالكشف عن الأدوية والمواد السامة وتحليلها.",
      icon: "flask-conical",
      order: 2,
      isVisible: true,
    },
    {
      _key: "prog-3",
      title: "التدريب والدراسات العليا",
      description:
        "المساهمة في التدريب الأكاديمي والمهني لطلاب الدراسات العليا والكوادر المتخصصة في المجالات المرتبطة بالسموم الإكلينيكية والمعملية.",
      icon: "graduation-cap",
      order: 3,
      isVisible: true,
    },
  ],
  audiences: [
    {
      _key: "aud-1",
      title: "الأطباء",
      icon: "stethoscope",
      order: 1,
      isVisible: true,
    },
    {
      _key: "aud-2",
      title: "الصيادلة",
      icon: "pill",
      order: 2,
      isVisible: true,
    },
    {
      _key: "aud-3",
      title: "التمريض",
      icon: "heart-pulse",
      order: 3,
      isVisible: true,
    },
    {
      _key: "aud-4",
      title: "طلاب كليات الطب",
      icon: "graduation-cap",
      order: 4,
      isVisible: true,
    },
    {
      _key: "aud-5",
      title: "طلاب التخصصات ذات الصلة",
      icon: "book-open",
      order: 5,
      isVisible: true,
    },
  ],
  collaboration: {
    title: "شراكات وتعاون علمي",
    description:
      "يتعاون المركز في أنشطته التدريبية مع جامعة القاهرة ووزارة الصحة ومؤسسات بحثية وتعليمية أخرى، بما يدعم تبادل المعرفة والخبرات في مجال السموم.",
  },
  cta: {
    label: "تواصل معنا",
    href: "#contact",
  },
};

// Helper for 2-digit ordinal string
function formatIndex(n: number): string {
  return String(n).padStart(2, "0");
}

interface TrainingProps {
  data?: TrainingData;
}

export function Training({ data }: TrainingProps) {
  const eyebrow = data?.eyebrow || DEFAULT_TRAINING_DATA.eyebrow;
  const title = data?.title || DEFAULT_TRAINING_DATA.title;
  const description = data?.description || DEFAULT_TRAINING_DATA.description;
  const introduction =
    data?.introduction && data.introduction.length > 0
      ? data.introduction
      : DEFAULT_TRAINING_DATA.introduction!;

  const rawPrograms =
    data?.programs && data.programs.length > 0
      ? data.programs
      : DEFAULT_TRAINING_DATA.programs!;
  const visiblePrograms = [...rawPrograms]
    .filter((prog) => prog.isVisible !== false)
    .sort((a, b) => a.order - b.order);

  const rawAudiences =
    data?.audiences && data.audiences.length > 0
      ? data.audiences
      : DEFAULT_TRAINING_DATA.audiences!;
  const visibleAudiences = [...rawAudiences]
    .filter((aud) => aud.isVisible !== false)
    .sort((a, b) => a.order - b.order);

  const collaboration =
    data?.collaboration || DEFAULT_TRAINING_DATA.collaboration;
  const cta = data?.cta || DEFAULT_TRAINING_DATA.cta;

  return (
    <section
      id="training"
      className="training-section"
      aria-labelledby="training-heading"
    >
      <div className="training-container">
        {/* ── 1. Section Header & Lead Introduction ── */}
        <div className="training-header">
          <div className="training-header__intro-column">
            {/* Eyebrow badge */}
            <p className="training-eyebrow" aria-label="عنوان فرعي">
              <span className="training-eyebrow__line" aria-hidden="true" />
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>

            {/* Main Title */}
            <h2 id="training-heading" className="training-title">
              {title}
            </h2>

            {/* Description */}
            <p className="training-desc">{description}</p>
          </div>

          {/* Institutional Introduction text card */}
          <div className="training-lead-card" aria-label="المقدمة التدريبية">
            <div className="training-lead-card__badge" aria-hidden="true">
              <span className="training-lead-card__dot" />
              المظلة الأكاديمية والمهنية
            </div>
            <div className="training-lead-card__content">
              <PortableText
                value={introduction}
                components={portableTextComponents}
              />
            </div>
          </div>
        </div>

        {/* ── 2. Academic Program Index (01, 02, 03) ── */}
        <div className="training-programs">
          <div className="training-programs__header">
            <h3 className="training-programs__section-title">
              البرامج والدورات التدريبية المتخصصة
            </h3>
            <span className="training-programs__count-tag">
              {visiblePrograms.length} برامج رئيسية
            </span>
          </div>

          <div
            className="training-programs__grid"
            role="list"
            aria-label="قائمة البرامج التدريبية"
          >
            {visiblePrograms.map((program, idx) => {
              const IconComp = getTrainingIcon(program.icon);
              const displayNum = formatIndex(idx + 1);

              return (
                <div
                  key={program._key || `prog-${idx}`}
                  role="listitem"
                  className="training-program-card"
                  tabIndex={0}
                >
                  <div className="training-program-card__top">
                    {/* Dynamic Order Number (01, 02, 03) */}
                    <span
                      className="training-program-card__number"
                      aria-label={`البرنامج رقم ${displayNum}`}
                    >
                      {displayNum}
                    </span>

                    {/* Icon */}
                    <div
                      className="training-program-card__icon-wrap"
                      aria-hidden="true"
                    >
                      <IconComp
                        className="training-program-card__icon"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  <div className="training-program-card__body">
                    <h4 className="training-program-card__title">
                      {program.title}
                    </h4>
                    <p className="training-program-card__desc">
                      {program.description}
                    </p>
                  </div>

                  <div
                    className="training-program-card__bottom-accent"
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 3. Target Audience (الفئات المستهدفة) ── */}
        <div className="training-audiences">
          <div className="training-audiences__header">
            <div className="training-audiences__title-group">
              <Users
                className="w-4 h-4 text-neutral-400"
                aria-hidden="true"
              />
              <h3 className="training-audiences__title">
                الفئات المستهدفة بالتدريب
              </h3>
            </div>
            <p className="training-audiences__subtitle">
              تستهدف البرامج التدريبية بالمركز الكوادر والطلاب في التخصصات
              الصحية والعلوم ذات الصلة
            </p>
          </div>

          <div
            className="training-audiences__list"
            role="list"
            aria-label="الفئات المستهدفة"
          >
            {visibleAudiences.map((aud, idx) => {
              const AudIcon = getTrainingIcon(aud.icon);
              return (
                <div
                  key={aud._key || `aud-${idx}`}
                  role="listitem"
                  className="training-audience-chip"
                >
                  <div
                    className="training-audience-chip__icon"
                    aria-hidden="true"
                  >
                    <AudIcon className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <span className="training-audience-chip__label">
                    {aud.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 4. Academic Collaboration & Contact CTA ── */}
        <div className="training-footer">
          <div className="training-collaboration-card">
            <div className="training-collaboration-card__icon" aria-hidden="true">
              <Building2 className="w-5 h-5 text-neutral-300" strokeWidth={1.5} />
            </div>

            <div className="training-collaboration-card__content">
              <h4 className="training-collaboration-card__title">
                {collaboration?.title}
              </h4>
              <p className="training-collaboration-card__desc">
                {collaboration?.description}
              </p>
            </div>

            {cta?.label && cta?.href && (
              <div className="training-collaboration-card__action">
                <Link
                  href={cta.href}
                  className="training-cta-button"
                  aria-label={cta.label}
                >
                  <span>{cta.label}</span>
                  <ArrowLeft className="w-4 h-4 rtl:rotate-0" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Scoped CSS Styles ── */}
      <style>{`
        /* Section Shell */
        .training-section {
          position: relative;
          padding: 5rem 0 6rem;
          background-color: #0E121B;
          color: #FFFFFF;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        /* Ambient Institutional Architectural Lines */
        .training-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: linear-gradient(
              to right,
              rgba(255, 255, 255, 0.02) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(255, 255, 255, 0.02) 1px,
              transparent 1px
            );
          background-size: 48px 48px;
          pointer-events: none;
        }

        .training-container {
          position: relative;
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          flex-direction: column;
          gap: 4rem;
        }

        @media (min-width: 640px) {
          .training-container {
            padding: 0 2rem;
            gap: 4.5rem;
          }
        }
        @media (min-width: 1024px) {
          .training-container {
            padding: 0 3rem;
            gap: 5.5rem;
          }
          .training-section {
            padding: 7rem 0 8rem;
          }
        }

        /* ── 1. Section Header ── */
        .training-header {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (min-width: 1024px) {
          .training-header {
            grid-template-columns: 1.2fr 1fr;
            gap: 4rem;
          }
        }

        .training-header__intro-column {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .training-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.625rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
          margin: 0;
        }

        .training-eyebrow__line {
          display: inline-block;
          width: 1.75rem;
          height: 1px;
          background-color: rgba(255, 255, 255, 0.25);
        }

        .training-title {
          font-size: clamp(1.6rem, 3.5vw, 2.35rem);
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0;
        }

        .training-desc {
          font-size: 0.96875rem;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.58);
          margin: 0;
        }

        /* Lead Intro Card */
        .training-lead-card {
          background-color: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 1.5rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          backdrop-filter: blur(8px);
        }

        @media (min-width: 640px) {
          .training-lead-card {
            padding: 1.75rem 2rem;
          }
        }

        .training-lead-card__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 0.04em;
        }

        .training-lead-card__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.4);
        }

        .training-lead-card__content {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
        }

        .training-intro__paragraph {
          font-size: 0.90625rem;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.65);
          margin: 0;
        }

        /* ── 2. Academic Program Index ── */
        .training-programs {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .training-programs__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 0.875rem;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .training-programs__section-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
        }

        .training-programs__count-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.35);
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
          padding: 0.25rem 0.625rem;
          border-radius: 4px;
        }

        .training-programs__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 768px) {
          .training-programs__grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
          }
        }

        .training-program-card {
          position: relative;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 1.75rem 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.5rem;
          transition: background-color 0.25 ease, border-color 0.25s ease, transform 0.25s ease;
          outline: none;
        }

        .training-program-card:hover,
        .training-program-card:focus-visible {
          background-color: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .training-program-card:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.5);
          outline-offset: 2px;
        }

        .training-program-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .training-program-card__number {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: rgba(255, 255, 255, 0.25);
          font-variant-numeric: tabular-nums;
          transition: color 0.2s ease;
        }

        .training-program-card:hover .training-program-card__number {
          color: rgba(255, 255, 255, 0.65);
        }

        .training-program-card__icon-wrap {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 6px;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .training-program-card:hover .training-program-card__icon-wrap {
          border-color: rgba(255, 255, 255, 0.25);
          background-color: rgba(255, 255, 255, 0.09);
        }

        .training-program-card__icon {
          width: 1.125rem;
          height: 1.125rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .training-program-card:hover .training-program-card__icon {
          color: #FFFFFF;
        }

        .training-program-card__body {
          display: flex;
          flex-direction: column;
          gap: 0.625rem;
        }

        .training-program-card__title {
          font-size: 1.0625rem;
          font-weight: 700;
          line-height: 1.4;
          color: #FFFFFF;
          margin: 0;
        }

        .training-program-card__desc {
          font-size: 0.84375rem;
          line-height: 1.68;
          color: rgba(255, 255, 255, 0.48);
          margin: 0;
        }

        .training-program-card__bottom-accent {
          position: absolute;
          bottom: -1px;
          inset-inline: 1.5rem;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          opacity: 0;
          transition: opacity 0.25s ease;
        }

        .training-program-card:hover .training-program-card__bottom-accent {
          opacity: 1;
        }

        /* ── 3. Target Audience ── */
        .training-audiences {
          background-color: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 8px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .training-audiences {
            padding: 2rem;
          }
        }

        .training-audiences__header {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .training-audiences__title-group {
          display: flex;
          align-items: center;
          gap: 0.625rem;
        }

        .training-audiences__title {
          font-size: 1rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 0;
        }

        .training-audiences__subtitle {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.42);
          margin: 0;
        }

        .training-audiences__list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .training-audience-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.625rem;
          background-color: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 6px;
          padding: 0.5rem 0.875rem;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }

        .training-audience-chip:hover {
          background-color: rgba(255, 255, 255, 0.07);
          border-color: rgba(255, 255, 255, 0.18);
        }

        .training-audience-chip__icon {
          color: rgba(255, 255, 255, 0.6);
          display: flex;
          align-items: center;
        }

        .training-audience-chip__label {
          font-size: 0.875rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.82);
        }

        /* ── 4. Academic Collaboration & CTA ── */
        .training-footer {
          margin-top: -0.5rem;
        }

        .training-collaboration-card {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.03) 0%,
            rgba(255, 255, 255, 0.01) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .training-collaboration-card {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            padding: 2rem 2.25rem;
          }
        }

        .training-collaboration-card__icon {
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 8px;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .training-collaboration-card__content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .training-collaboration-card__title {
          font-size: 1.0625rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 0;
        }

        .training-collaboration-card__desc {
          font-size: 0.875rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.55);
          margin: 0;
          max-width: 44rem;
        }

        .training-collaboration-card__action {
          flex-shrink: 0;
        }

        .training-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.625rem;
          background-color: #FFFFFF;
          color: #0E121B;
          font-size: 0.875rem;
          font-weight: 700;
          padding: 0.75rem 1.375rem;
          border-radius: 6px;
          transition: background-color 0.2s ease, transform 0.2s ease;
          text-decoration: none;
        }

        .training-cta-button:hover {
          background-color: rgba(255, 255, 255, 0.9);
          transform: translateY(-1px);
        }

        .training-cta-button:focus-visible {
          outline: 2px solid #FFFFFF;
          outline-offset: 3px;
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .training-program-card,
          .training-program-card__number,
          .training-program-card__icon-wrap,
          .training-program-card__bottom-accent,
          .training-audience-chip,
          .training-cta-button {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
