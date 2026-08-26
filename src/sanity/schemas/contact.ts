import { defineField, defineType } from "sanity";

export const contact = defineType({
  name: "contact",
  title: "اتصل بنا (Contact Section)",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "العنوان الفرعي العلوي (Eyebrow)",
      type: "string",
      initialValue: "تواصل معنا",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "عنوان قسم التواصل الرئيسي",
      type: "string",
      initialValue: "يسعدنا تواصلكم معنا",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "وصف قسم التواصل",
      type: "text",
      rows: 3,
      initialValue:
        "للاستفسارات والتواصل مع المركز، يمكنكم زيارة مقرنا أو التواصل معنا هاتفيًا، كما يمكنكم إرسال رسالتكم مباشرة من خلال النموذج التالي.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "contactDetails",
      title: "بيانات الاتصال والمعلومات المؤسسية",
      type: "object",
      fields: [
        defineField({
          name: "affiliation",
          title: "التبعية الأكاديمية / المؤسسية",
          type: "string",
          initialValue: "كلية الطب – جامعة القاهرة",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "address",
          title: "العنوان الفعلي للمركز",
          type: "string",
          initialValue: "قصر العيني – كلية الطب، المنيل، القاهرة، 11956، مصر",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "phone",
          title: "رقم الهاتف المباشر",
          type: "string",
          initialValue: "+20 2 23647545",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "form",
      title: "إعدادات نموذج التواصل",
      type: "object",
      fields: [
        defineField({
          name: "title",
          title: "عنوان النموذج",
          type: "string",
          initialValue: "أرسل لنا رسالة",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "description",
          title: "وصف النموذج",
          type: "text",
          rows: 2,
          initialValue:
            "يمكنكم استخدام النموذج لإرسال استفساراتكم أو رسائلكم، وسنتلقى رسالتكم عبر البريد الإلكتروني.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "nameLabel",
          title: "تسمية حقل الاسم",
          type: "string",
          initialValue: "الاسم الكامل",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "emailLabel",
          title: "تسمية حقل البريد الإلكتروني",
          type: "string",
          initialValue: "البريد الإلكتروني",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "phoneLabel",
          title: "تسمية حقل الهاتف",
          type: "string",
          initialValue: "رقم الهاتف",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "subjectLabel",
          title: "تسمية حقل الموضوع",
          type: "string",
          initialValue: "الموضوع",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "messageLabel",
          title: "تسمية حقل الرسالة",
          type: "string",
          initialValue: "الرسالة",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "submitLabel",
          title: "نص زر الإرسال",
          type: "string",
          initialValue: "إرسال الرسالة",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "loadingLabel",
          title: "نص زر الإرسال أثناء التحميل",
          type: "string",
          initialValue: "جاري الإرسال...",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "successMessage",
          title: "رسالة النجاح",
          type: "text",
          rows: 2,
          initialValue: "تم إرسال رسالتكم بنجاح. شكرًا لتواصلكم معنا.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "errorMessage",
          title: "رسالة الخطأ العام",
          type: "text",
          rows: 2,
          initialValue: "تعذر إرسال الرسالة حاليًا. يرجى المحاولة مرة أخرى.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "nameValidation",
          title: "رسالة خطأ حقل الاسم",
          type: "string",
          initialValue: "الاسم مطلوب",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "emailValidation",
          title: "رسالة خطأ حقل البريد",
          type: "string",
          initialValue: "يرجى إدخال بريد إلكتروني صحيح",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "subjectValidation",
          title: "رسالة خطأ حقل الموضوع",
          type: "string",
          initialValue: "الموضوع مطلوب",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "messageValidation",
          title: "رسالة خطأ حقل الرسالة",
          type: "string",
          initialValue: "الرسالة مطلوبة",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "map",
      title: "إعدادات الخريطة / رابط الموقع الجغرافي",
      type: "object",
      fields: [
        defineField({
          name: "enabled",
          title: "تفعيل رابط الخريطة",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "url",
          title: "رابط خرائط جوجل (Google Maps Link)",
          type: "url",
          initialValue: "https://maps.google.com/?q=Kasr+Al+Ainy+Faculty+of+Medicine",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "eyebrow",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "تواصل معنا",
        subtitle: subtitle || "Contact Section",
      };
    },
  },
});
