import { defineField, defineType } from "sanity";

export const about = defineType({
  name: "about",
  title: "عن المركز (About Section)",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "العنوان الفرعي (Eyebrow)",
      type: "string",
      initialValue: "عن المركز",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "العنوان الرئيسي (Title)",
      type: "string",
      initialValue: "خبرة متخصصة تمتد لأكثر من عقدين في مجال السموم",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "الوصف الافتتاحي (Description)",
      type: "text",
      rows: 3,
      initialValue:
        "أُنشئ المركز القومي لبحوث السموم البيئية والسريرية وبدأ العمل عام 2004، بعد نحو 20 عامًا من جهود التخطيط، بهدف توفير رعاية متخصصة لحالات التسمم وإدارة الحالات التي تحتاج إلى خبرات متخصصة في مجال السموم.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "history",
      title: "تاريخ وتطور المركز (History)",
      type: "array",
      of: [{ type: "block" }],
      initialValue: [
        {
          _key: "hist-p1",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "hist-p1-c1",
              _type: "span",
              text: "بدأ المركز القومي لبحوث السموم البيئية والسريرية عمله عام 2004، بعد نحو 20 عامًا من جهود التخطيط لإنشاء مركز متخصص في مجال السموم.",
            },
          ],
        },
        {
          _key: "hist-p2",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "hist-p2-c1",
              _type: "span",
              text: "وقبل إنشاء المركز، كانت حالات التسمم تُدار من خلال وحدة صغيرة تابعة لقسم طب المهنة والبيئة، والذي كان يُعرف سابقًا بقسم الطب الصناعي والأمراض المهنية.",
            },
          ],
        },
        {
          _key: "hist-p3",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "hist-p3-c1",
              _type: "span",
              text: "كانت حالات التسمم تُحال من قسم الطوارئ الرئيسي بمستشفى قصر العيني إلى المركز لتلقي الرعاية المتخصصة، وقد تم علاج أكثر من 5,000 حالة وفقًا للسجلات الرسمية خلال تلك الفترة.",
            },
          ],
        },
        {
          _key: "hist-p4",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "hist-p4-c1",
              _type: "span",
              text: "ويشغل المركز حاليًا ثلاثة طوابق من المبنى، ويستقبل ويدير ما يقارب 13,000 حالة سنويًا، بينما تجاوز إجمالي الحالات التي تم التعامل معها منذ إنشائه 250,000 حالة.",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "highlights",
      title: "إحصائيات وأرقام رئيسية (Highlights)",
      type: "array",
      of: [
        {
          type: "object",
          name: "highlight",
          title: "حقيقة / إحصائية",
          fields: [
            defineField({
              name: "value",
              title: "القيمة (Value)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "label",
              title: "الوصف (Label)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "icon",
              title: "معرف الأيقونة (Icon ID)",
              type: "string",
              description: "calendar, users, activity, building-2",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "value",
              subtitle: "label",
            },
          },
        },
      ],
      initialValue: [
        {
          _key: "hl-1",
          value: "2004",
          label: "عام بدء عمل المركز",
          icon: "calendar",
        },
        {
          _key: "hl-2",
          value: "+250,000",
          label: "حالة تم التعامل معها منذ إنشاء المركز",
          icon: "users",
        },
        {
          _key: "hl-3",
          value: "16,178",
          label: "حالة تم التعامل معها خلال عام 2025",
          icon: "activity",
        },
        {
          _key: "hl-4",
          value: "3",
          label: "طوابق يشغلها المركز",
          icon: "building-2",
        },
      ],
    }),
    defineField({
      name: "teamDescription",
      title: "وصف الفريق الطبي (Team Description)",
      type: "text",
      rows: 3,
      initialValue:
        "يضم المركز أطباء من خريجي كلية الطب بجامعة القاهرة، ويحملون درجات علمية عليا في طب المهنة والبيئة، والطب الشرعي والسموم، أو علم الأدوية الإكلينيكي من الكلية نفسها.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "صورة قسم عن المركز (About Image)",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "النص البديل للصورة (Alt Text)",
          type: "string",
          initialValue:
            "المركز القومي لبحوث السموم البيئية والسريرية بجامعة القاهرة",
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
        title: title || "عن المركز",
        subtitle: subtitle || "About Section",
      };
    },
  },
});
