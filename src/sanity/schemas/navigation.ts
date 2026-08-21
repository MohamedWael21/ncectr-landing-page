import { defineArrayMember, defineField, defineType } from "sanity";

export const navigation = defineType({
  name: "navigation",
  title: "القائمة الرئيسية (Navigation)",
  type: "document",
  fields: [
    defineField({
      name: "brandName",
      title: "اسم المركز (الاسم الرئيسي)",
      type: "string",
      initialValue: "المركز القومي لبحوث السموم البيئية والسريرية",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "brandSubtitle",
      title: "الجهة التابع لها (الاسم الفرعي)",
      type: "string",
      initialValue: "جامعة القاهرة",
    }),
    defineField({
      name: "logo",
      title: "شعار المركز (Logo)",
      type: "image",
      description: "يمكن رفع شعار المركز الرسمي بدلاً من الشعار المؤقت",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "النص البديل للشعار (Alt Text)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "items",
      title: "روابط القائمة",
      type: "array",
      of: [defineArrayMember({ type: "navItem" })],
      initialValue: [
        { title: "الرئيسية", href: "/", icon: "home", isVisible: true, order: 1 },
        { title: "عن المركز", href: "#about", icon: "info", isVisible: true, order: 2 },
        { title: "الخدمات", href: "#services", icon: "briefcase", isVisible: true, order: 3 },
        { title: "التدريب", href: "#training", icon: "graduation-cap", isVisible: true, order: 4 },
        { title: "الإحصائيات", href: "#statistics", icon: "bar-chart-3", isVisible: true, order: 5 },
        { title: "تواصل معنا", href: "#contact", icon: "phone", isVisible: true, order: 6 },
      ],
    }),
    defineField({
      name: "cta",
      title: "زر الإجراء الرئيسي بالقائمة",
      type: "cta",
      initialValue: {
        label: "تواصل معنا",
        href: "#contact",
      },
    }),
  ],
  preview: {
    select: {
      title: "brandName",
      subtitle: "brandSubtitle",
    },
    prepare({ title, subtitle }) {
      return {
        title: "إعدادات القائمة الرئيسية",
        subtitle: `${title || ""} - ${subtitle || ""}`,
      };
    },
  },
});
