import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "القسم الرئيسي (Hero Section)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "الشعار التعريفي (Tagline)",
      type: "string",
      description: "يُعرض أسفل اسم المركز في القسم الرئيسي — وليس كعنوان H1",
      initialValue: "خبرة متخصصة في مواجهة مخاطر السموم وحماية المجتمع",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "الوصف التفصيلي",
      type: "text",
      rows: 3,
      initialValue:
        "نقدم خدمات متخصصة في التعامل مع حالات التسمم الحادة، والفحوصات المعملية، والتدريب والبحث العلمي في مجال السموم البيئية والسريرية.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "primaryCta",
      title: "زر الإجراء الرئيسي",
      type: "cta",
      initialValue: {
        label: "استكشف خدماتنا",
        href: "#services",
      },
    }),
    defineField({
      name: "secondaryCta",
      title: "زر الإجراء الثانوي",
      type: "cta",
      initialValue: {
        label: "تعرف على المركز",
        href: "#about",
      },
    }),
    defineField({
      name: "image",
      title: "صورة الخلفية الرئيسية",
      description: "تُعرض كخلفية كاملة للقسم الرئيسي مع طبقة تعتيم فوقها",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "النص البديل للصورة (Alt Text)",
          type: "string",
          description: "وصف للصورة لتعزيز إمكانية الوصول وSEO",
        }),
      ],
    }),
    defineField({
      name: "logos",
      title: "الشعارات (Logos)",
      description: "أضف حتى 3 شعارات لجهات الشراكة أو الاعتماد — تظهر على يسار القسم الرئيسي",
      type: "array",
      of: [
        {
          type: "object",
          name: "logoItem",
          title: "شعار",
          fields: [
            defineField({
              name: "image",
              title: "صورة الشعار",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "alt",
              title: "اسم الجهة (Alt Text)",
              type: "string",
              description: "اسم الجهة التي ينتمي إليها الشعار",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "alt",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(3).error("الحد الأقصى للشعارات هو 3"),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "القسم الرئيسي",
        subtitle: subtitle || "Hero Section",
      };
    },
  },
});
