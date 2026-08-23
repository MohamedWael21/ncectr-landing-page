import { defineField, defineType } from "sanity";

export const training = defineType({
  name: "training",
  title: "التدريب والتعليم (Training Section)",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "العنوان الفرعي / الإيبرو (Eyebrow)",
      type: "string",
      initialValue: "التدريب والتعليم",
      validation: (Rule) => Rule.required(),
      description: "نص العنوان الصغير الذي يظهر أعلى عنوان القسم.",
    }),
    defineField({
      name: "title",
      title: "العنوان الرئيسي للقسم (Section Title)",
      type: "string",
      initialValue: "نشارك المعرفة ونبني الخبرات في مجال السموم",
      validation: (Rule) => Rule.required(),
      description: "العنوان الرئيسي البارز لقسم التدريب.",
    }),
    defineField({
      name: "description",
      title: "الوصف التمهيدي للقسم (Section Description)",
      type: "text",
      rows: 3,
      initialValue:
        "يقدم المركز برامج تدريبية متخصصة في مجال السموم الإكلينيكية والمعملية، بما يسهم في تطوير مهارات العاملين والطلاب في المجالات الطبية والعلمية ذات الصلة.",
      validation: (Rule) => Rule.required(),
      description: "الوصف المختصر الذي يظهر أسفل عنوان القسم.",
    }),
    defineField({
      name: "introduction",
      title: "المقدمة التعريفية للقسم (Introduction Paragraphs)",
      type: "array",
      of: [{ type: "block" }],
      description: "نص المقدمة الذي يشرح اهتمام المركز بنقل الخبرات والتخصصات.",
      initialValue: [
        {
          _key: "intro-1",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "intro-1-c",
              _type: "span",
              text: "يولي المركز اهتمامًا كبيرًا بالتدريب والتعليم ونقل الخبرات المتخصصة في مجال السموم، باعتبارهما جزءًا أساسيًا من دوره العلمي والمهني.",
            },
          ],
        },
        {
          _key: "intro-2",
          _type: "block",
          style: "normal",
          children: [
            {
              _key: "intro-2-c",
              _type: "span",
              text: "ويقدم المركز دورات تدريبية في السموم الإكلينيكية والسموم المعملية، تستهدف العاملين في المجال الطبي والطلاب في التخصصات ذات الصلة، مع الاستفادة من الخبرات الأكاديمية والعملية المتوفرة لدى المركز.",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "programs",
      title: "البرامج التدريبية (Training Programs)",
      type: "array",
      description: "البرامج التدريبية التي يعرضها المركز في هذا القسم.",
      of: [
        {
          type: "object",
          name: "programItem",
          title: "برنامج تدريبي",
          fields: [
            defineField({
              name: "title",
              title: "عنوان البرنامج (Program Title)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "وصف البرنامج (Program Description)",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "icon",
              title: "رمز الأيقونة (Icon Key)",
              type: "string",
              description:
                "اختر من: stethoscope, flask-conical, graduation-cap",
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
              description: "أوقف التشغيل لإخفاء هذا البرنامج مؤقتًا دون حذفه",
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "order",
              isVisible: "isVisible",
            },
            prepare({
              title,
              subtitle,
              isVisible,
            }: {
              title?: string;
              subtitle?: number;
              isVisible?: boolean;
            }) {
              const orderLabel = subtitle !== undefined ? `#${subtitle}` : "—";
              const visLabel = isVisible === false ? " · مخفي" : "";
              return {
                title: title || "برنامج تدريبي",
                subtitle: `${orderLabel}${visLabel}`,
              };
            },
          },
        },
      ],
      initialValue: [
        {
          _key: "prog-1",
          title: "السموم الإكلينيكية",
          description:
            "تدريب متخصص في الجوانب الإكلينيكية للتعامل مع حالات التسمم، بما يدعم تطوير المعرفة والمهارات اللازمة للعاملين في المجال الطبي.",
          icon: "stethoscope",
          order: 1,
          isVisible: true,
        },
        {
          _key: "prog-2",
          title: "السموم المعملية",
          description:
            "تدريب متخصص في الجوانب المعملية للسموم، بما يشمل المفاهيم والمهارات المرتبطة بالكشف عن الأدوية والمواد السامة وتحليلها.",
          icon: "flask-conical",
          order: 2,
          isVisible: true,
        },
        {
          _key: "prog-3",
          title: "التدريب والدراسات العليا",
          description:
            "المساهمة في التدريب الأكاديمي والمهني لطلاب الدراسات العليا والكوادر المتخصصة في المجالات المرتبطة بالسموم الإكلينيكية والمعملية.",
          icon: "graduation-cap",
          order: 3,
          isVisible: true,
        },
      ],
    }),
    defineField({
      name: "audiences",
      title: "الفئات المستهدفة (Target Audiences)",
      type: "array",
      description: "الفئات المستهدفة من البرامج التدريبية بالمركز.",
      of: [
        {
          type: "object",
          name: "audienceItem",
          title: "فئة مستهدفة",
          fields: [
            defineField({
              name: "title",
              title: "اسم الفئة (Audience Title)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "icon",
              title: "رمز الأيقونة (Icon Key)",
              type: "string",
              description:
                "اختر من: stethoscope, pill, heart-pulse, graduation-cap, book-open",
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
              description: "أوقف التشغيل لإخفاء هذه الفئة مؤقتًا دون حذفها",
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "order",
              isVisible: "isVisible",
            },
            prepare({
              title,
              subtitle,
              isVisible,
            }: {
              title?: string;
              subtitle?: number;
              isVisible?: boolean;
            }) {
              const orderLabel = subtitle !== undefined ? `#${subtitle}` : "—";
              const visLabel = isVisible === false ? " · مخفي" : "";
              return {
                title: title || "فئة مستهدفة",
                subtitle: `${orderLabel}${visLabel}`,
              };
            },
          },
        },
      ],
      initialValue: [
        {
          _key: "aud-1",
          title: "الأطباء",
          icon: "stethoscope",
          order: 1,
          isVisible: true,
        },
        {
          _key: "aud-2",
          title: "الصيادلة",
          icon: "pill",
          order: 2,
          isVisible: true,
        },
        {
          _key: "aud-3",
          title: "التمريض",
          icon: "heart-pulse",
          order: 3,
          isVisible: true,
        },
        {
          _key: "aud-4",
          title: "طلاب كليات الطب",
          icon: "graduation-cap",
          order: 4,
          isVisible: true,
        },
        {
          _key: "aud-5",
          title: "طلاب التخصصات ذات الصلة",
          icon: "book-open",
          order: 5,
          isVisible: true,
        },
      ],
    }),
    defineField({
      name: "collaboration",
      title: "التعاون والشراكات (Collaboration)",
      type: "object",
      description: "المعلومات الخاصة بالتعاون الأكاديمي والمؤسسي.",
      fields: [
        defineField({
          name: "title",
          title: "عنوان قسم الشراكات (Title)",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "description",
          title: "تفاصيل الشراكات (Description)",
          type: "text",
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
      ],
      initialValue: {
        title: "شراكات وتعاون علمي",
        description:
          "يتعاون المركز في أنشطته التدريبية مع جامعة القاهرة ووزارة الصحة ومؤسسات بحثية وتعليمية أخرى، بما يدعم تبادل المعرفة والخبرات في مجال السموم.",
      },
    }),
    defineField({
      name: "cta",
      title: "زر الدعوة للتواصل (CTA Button)",
      type: "cta",
      description: "نص ورابط زر التواصل الذي يتجه نحو قسم تواصل معنا.",
      initialValue: {
        label: "تواصل معنا",
        href: "#contact",
      },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "eyebrow",
    },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return {
        title: title || "التدريب والتعليم",
        subtitle: subtitle || "Training Section",
      };
    },
  },
});
