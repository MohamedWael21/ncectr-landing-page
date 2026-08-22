import { defineField, defineType } from "sanity";

export const services = defineType({
  name: "services",
  title: "خدمات المركز (Services Section)",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "العنوان الفرعي / الإيبرو (Eyebrow)",
      type: "string",
      initialValue: "خدمات المركز",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "العنوان الرئيسي للقسم (Section Title)",
      type: "string",
      initialValue:
        "خدمات متخصصة لدعم رعاية حالات التسمم والبحث والتدريب",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "الوصف التمهيدي للقسم (Section Description)",
      type: "text",
      rows: 3,
      initialValue:
        "يقدم المركز مجموعة متكاملة من الخدمات الطبية والمعملية والتدريبية والاستشارية، إلى جانب دوره في خدمة المجتمع والتوعية بمخاطر السموم.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "items",
      title: "قائمة الخدمات (Service Items)",
      type: "array",
      of: [
        {
          type: "object",
          name: "serviceItem",
          title: "خدمة",
          fields: [
            defineField({
              name: "title",
              title: "عنوان الخدمة (Service Title)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "وصف الخدمة (Service Description)",
              type: "text",
              rows: 4,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "icon",
              title: "معرف الأيقونة (Icon ID)",
              type: "string",
              description:
                "اختر من: stethoscope, flask-conical, graduation-cap, megaphone, messages-square",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "order",
              title: "الترتيب (Display Order)",
              type: "number",
              description: "الرقم الأصغر يظهر أولاً",
              validation: (Rule) => Rule.required().min(1),
            }),
            defineField({
              name: "isVisible",
              title: "ظاهر على الموقع؟ (Is Visible)",
              type: "boolean",
              initialValue: true,
              description:
                "أوقف التشغيل لإخفاء هذه الخدمة مؤقتًا دون حذفها",
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "order",
              isVisible: "isVisible",
            },
            prepare({ title, subtitle, isVisible }: { title?: string; subtitle?: number; isVisible?: boolean }) {
              const orderLabel =
                subtitle !== undefined ? `#${subtitle}` : "—";
              const visLabel = isVisible === false ? " · مخفي" : "";
              return {
                title: title || "خدمة",
                subtitle: `${orderLabel}${visLabel}`,
              };
            },
          },
        },
      ],
      initialValue: [
        {
          _key: "svc-1",
          title: "الخدمات الطبية والعلاجية",
          description:
            "استقبال جميع أنواع حالات التسمم الحادة، بما في ذلك حالات التسمم الدوائي والكيميائي والبيولوجي وحالات التسمم الناتجة عن لدغات الثعابين والعقارب، مع توفير الرعاية والعلاج المناسبين للحالات التي تستدعي المتابعة أو الحجز.",
          icon: "stethoscope",
          order: 1,
          isVisible: true,
        },
        {
          _key: "svc-2",
          title: "الخدمات المعملية",
          description:
            "توفير الفحوصات المعملية وخدمات الكشف عن الأدوية والمواد السامة للمرضى، بالإضافة إلى تقديم الخدمات المعملية للجهات والمؤسسات والشركات المتعاقدة.",
          icon: "flask-conical",
          order: 2,
          isVisible: true,
        },
        {
          _key: "svc-3",
          title: "خدمات التدريب",
          description:
            "تقديم دورات تدريبية في مجال السموم الإكلينيكية والمعملية تستهدف العاملين في المجال الطبي والطلاب في التخصصات ذات الصلة، بالتعاون مع جامعة القاهرة ووزارة الصحة ومؤسسات بحثية وتعليمية أخرى.",
          icon: "graduation-cap",
          order: 3,
          isVisible: true,
        },
        {
          _key: "svc-4",
          title: "خدمة المجتمع والتوعية",
          description:
            "المساهمة في خدمة المجتمع والتوعية بمخاطر السموم والوقاية منها، بما يدعم نشر المعرفة المتعلقة بالتعامل الآمن مع مصادر التسمم.",
          icon: "megaphone",
          order: 4,
          isVisible: true,
        },
        {
          _key: "svc-5",
          title: "الاستشارات الفنية",
          description:
            "تقديم الاستشارات الفنية المتخصصة في مجال السموم ضمن الخدمات التي يقدمها المركز للجهات والفئات المستفيدة.",
          icon: "messages-square",
          order: 5,
          isVisible: true,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "eyebrow",
    },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return {
        title: title || "خدمات المركز",
        subtitle: subtitle || "Services Section",
      };
    },
  },
});
