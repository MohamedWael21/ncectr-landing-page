"use client";

import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { ContactFormData } from "@/types/landing";

interface ContactFormProps {
  data?: ContactFormData;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus = "idle" | "loading" | "success" | "error";

export function ContactForm({ data }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [customError, setCustomError] = useState<string | null>(null);

  // Default labels and messages from Sanity or fallback
  const title = data?.title || "أرسل لنا رسالة";
  const description =
    data?.description ||
    "يمكنكم استخدام النموذج لإرسال استفساراتكم أو رسائلكم، وسنتلقى رسالتكم عبر البريد الإلكتروني.";

  const nameLabel = data?.nameLabel || "الاسم الكامل";
  const emailLabel = data?.emailLabel || "البريد الإلكتروني";
  const phoneLabel = data?.phoneLabel || "رقم الهاتف";
  const subjectLabel = data?.subjectLabel || "الموضوع";
  const messageLabel = data?.messageLabel || "الرسالة";

  const submitLabel = data?.submitLabel || "إرسال الرسالة";
  const loadingLabel = data?.loadingLabel || "جاري الإرسال...";
  const successMessage =
    data?.successMessage || "تم إرسال رسالتكم بنجاح. شكرًا لتواصلكم معنا.";
  const errorMessage =
    data?.errorMessage ||
    "تعذر إرسال الرسالة حاليًا. يرجى المحاولة مرة أخرى.";

  const nameValidation =
    data?.nameValidation || data?.validationMessages?.name || "الاسم مطلوب";
  const emailValidation =
    data?.emailValidation ||
    data?.validationMessages?.email ||
    "يرجى إدخال بريد إلكتروني صحيح";
  const subjectValidation =
    data?.subjectValidation ||
    data?.validationMessages?.subject ||
    "الموضوع مطلوب";
  const messageValidation =
    data?.messageValidation ||
    data?.validationMessages?.message ||
    "الرسالة مطلوبة";

  const validateForm = (): boolean => {
    const newErrors: FieldErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = nameValidation;
    }

    if (!formData.email.trim()) {
      newErrors.email = emailValidation;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = emailValidation;
      }
    }

    if (!formData.subject.trim()) {
      newErrors.subject = subjectValidation;
    }

    if (!formData.message.trim()) {
      newErrors.message = messageValidation;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for field being edited
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (status === "error" || status === "success") {
      setStatus("idle");
      setCustomError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "loading") return;

    if (!validateForm()) {
      return;
    }

    setStatus("loading");
    setCustomError(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!serviceId || !templateId || !publicKey) {
      console.warn(
        "EmailJS environment variables are missing (NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY)."
      );
    }

    try {
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, {
          publicKey,
        });
      }

      setStatus("success");
      // Clear form inputs on success
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setErrors({});
    } catch (err: unknown) {
      console.error("EmailJS submission error:", err);
      setStatus("error");
      // Form values are preserved in formData state
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E2DF] rounded-lg p-6 sm:p-8 shadow-sm">
      <div className="mb-6 pb-4 border-b border-[#EDEDE9]">
        <h3 className="text-xl font-bold text-[#0B0C0E] mb-2">{title}</h3>
        <p className="text-sm text-[#525866] leading-relaxed">{description}</p>
      </div>

      {/* Status Notifications */}
      <div aria-live="polite" className="mb-6">
        {status === "success" && (
          <div className="flex items-start gap-3 p-4 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-[#166534]">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm font-medium leading-relaxed">
              {successMessage}
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-start gap-3 p-4 rounded-md bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm font-medium leading-relaxed">
              {customError || errorMessage}
            </div>
          </div>
        )}
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#0B0C0E] mb-1.5"
          >
            {nameLabel} <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`w-full px-4 py-2.5 rounded-md border text-sm text-[#0B0C0E] bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] ${
              errors.name ? "border-red-500 bg-red-50/20" : "border-[#E2E2DF] hover:border-[#868C98]"
            }`}
            placeholder="أدخل الاسم الثلاثي أو الكامل"
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600 font-medium">
              {errors.name}
            </p>
          )}
        </div>

        {/* Grid for Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#0B0C0E] mb-1.5"
            >
              {emailLabel} <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              dir="ltr"
              value={formData.email}
              onChange={handleChange}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`w-full px-4 py-2.5 rounded-md border text-sm text-[#0B0C0E] bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] text-left ${
                errors.email ? "border-red-500 bg-red-50/20" : "border-[#E2E2DF] hover:border-[#868C98]"
              }`}
              placeholder="name@example.com"
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-600 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone (Optional) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label
                htmlFor="contact-phone"
                className="block text-sm font-semibold text-[#0B0C0E]"
              >
                {phoneLabel}
              </label>
              <span className="text-xs text-[#868C98]">اختياري</span>
            </div>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              dir="ltr"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-md border border-[#E2E2DF] hover:border-[#868C98] text-sm text-[#0B0C0E] bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] text-left"
              placeholder="+20 100 000 0000"
            />
          </div>
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-[#0B0C0E] mb-1.5"
          >
            {subjectLabel} <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            className={`w-full px-4 py-2.5 rounded-md border text-sm text-[#0B0C0E] bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] ${
              errors.subject ? "border-red-500 bg-red-50/20" : "border-[#E2E2DF] hover:border-[#868C98]"
            }`}
            placeholder="عنوان الموضوع أو نوع الاستفسار"
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-xs text-red-600 font-medium">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#0B0C0E] mb-1.5"
          >
            {messageLabel} <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`w-full px-4 py-2.5 rounded-md border text-sm text-[#0B0C0E] bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] resize-y ${
              errors.message ? "border-red-500 bg-red-50/20" : "border-[#E2E2DF] hover:border-[#868C98]"
            }`}
            placeholder="اكتب رسالتك أو استفسارك بالتفصيل هنا..."
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-xs text-red-600 font-medium">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-md bg-[#0B0C0E] text-white text-sm font-semibold hover:bg-[#1E2024] active:bg-black transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{loadingLabel}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{submitLabel}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
