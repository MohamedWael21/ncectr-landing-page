"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { ContactInfo } from "@/components/landing/contact-info";
import { ContactForm } from "@/components/landing/contact-form";
import { ContactData } from "@/types/landing";

interface ContactProps {
  data?: ContactData;
}

const DEFAULT_CONTACT_DATA: ContactData = {
  eyebrow: "تواصل معنا",
  title: "يسعدنا تواصلكم معنا",
  description:
    "للاستفسارات والتواصل مع المركز، يمكنكم زيارة مقرنا أو التواصل معنا هاتفيًا، كما يمكنكم إرسال رسالتكم مباشرة من خلال النموذج التالي.",
  contactDetails: {
    affiliation: "كلية الطب – جامعة القاهرة",
    address: "قصر العيني – كلية الطب، المنيل، القاهرة، 11956، مصر",
    phone: "+20 2 23647545",
  },
  form: {
    title: "أرسل لنا رسالة",
    description:
      "يمكنكم استخدام النموذج لإرسال استفساراتكم أو رسائلكم، وسنتلقى رسالتكم عبر البريد الإلكتروني.",
    nameLabel: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "رقم الهاتف",
    subjectLabel: "الموضوع",
    messageLabel: "الرسالة",
    submitLabel: "إرسال الرسالة",
    loadingLabel: "جاري الإرسال...",
    successMessage: "تم إرسال رسالتكم بنجاح. شكرًا لتواصلكم معنا.",
    errorMessage: "تعذر إرسال الرسالة حاليًا. يرجى المحاولة مرة أخرى.",
    nameValidation: "الاسم مطلوب",
    emailValidation: "يرجى إدخال بريد إلكتروني صحيح",
    subjectValidation: "الموضوع مطلوب",
    messageValidation: "الرسالة مطلوبة",
  },
  map: {
    enabled: false,
  },
};

export function Contact({ data }: ContactProps) {
  const content = {
    eyebrow: data?.eyebrow || DEFAULT_CONTACT_DATA.eyebrow,
    title: data?.title || DEFAULT_CONTACT_DATA.title,
    description: data?.description || DEFAULT_CONTACT_DATA.description,
    contactDetails: data?.contactDetails || DEFAULT_CONTACT_DATA.contactDetails,
    form: data?.form || DEFAULT_CONTACT_DATA.form,
    map: data?.map || DEFAULT_CONTACT_DATA.map,
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#F8F8F6] border-t border-[#E2E2DF] relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <Container>
        {/* Header Section */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {content.eyebrow && (
            <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-[#0B0C0E] bg-[#FFFFFF] border border-[#E2E2DF] rounded-md shadow-xs">
              {content.eyebrow}
            </span>
          )}
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[#0B0C0E] tracking-tight mb-4 leading-tight"
          >
            {content.title}
          </h2>
          {content.description && (
            <p className="text-base sm:text-lg text-[#525866] leading-relaxed max-w-2xl">
              {content.description}
            </p>
          )}
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Info Panel (5 Columns on Desktop) */}
          <div className="lg:col-span-5 h-full">
            <ContactInfo
              details={content.contactDetails}
              map={content.map}
            />
          </div>

          {/* Contact Form Panel (7 Columns on Desktop) */}
          <div className="lg:col-span-7">
            <ContactForm data={content.form} />
          </div>
        </div>
      </Container>
    </section>
  );
}
