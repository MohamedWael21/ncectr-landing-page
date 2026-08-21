import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "القسم الرئيسي (Hero Section)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "العنوان الرئيسي (H1 Title)",
      type: "string",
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
      title: "الصورة الرئيسية للقسم",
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
