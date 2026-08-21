import { defineField, defineType } from "sanity";

export const cta = defineType({
  name: "cta",
  title: "رابط زر الإجراء (CTA)",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "نص الزر",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "الرابط (URL أو قسم #)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
