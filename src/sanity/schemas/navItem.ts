import { defineField, defineType } from "sanity";

export const navItem = defineType({
  name: "navItem",
  title: "عنصر القائمة الرئيسية",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "عنوان الرابط",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "الرابط",
      description: "مثال: / أو #about أو #services",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon",
      title: "اسم الأيقونة (اختياري)",
      description: "أسماء مدعومة: home, info, briefcase, graduation-cap, bar-chart-3, phone",
      type: "string",
    }),
    defineField({
      name: "isVisible",
      title: "ظاهر في القائمة",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "ترتيب الظهور",
      description: "رقم يحدد ترتيب الرابط (1، 2، 3...)",
      type: "number",
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "href",
      isVisible: "isVisible",
    },
    prepare({ title, subtitle, isVisible }) {
      return {
        title: title || "عنصر بدون عنوان",
        subtitle: `${subtitle || ""} ${isVisible === false ? "(مخفي)" : ""}`,
      };
    },
  },
});
