import Image from "next/image";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import {
  Calendar,
  Users,
  Activity,
  Building2,
  GraduationCap,
  Info,
  Building,
} from "lucide-react";
import { AboutData } from "@/types/landing";

interface AboutProps {
  data?: AboutData;
}

const iconMap: Record<string, React.ElementType> = {
  calendar: Calendar,
  users: Users,
  activity: Activity,
  "building-2": Building2,
  building: Building,
};

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-neutral-600 leading-relaxed text-base md:text-lg mb-4 font-normal">
        {children}
      </p>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-neutral-900">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  },
};

const defaultHistory = [
  {
    _key: "default-p1",
    _type: "block",
    style: "normal",
    children: [
      {
        _key: "default-p1-c1",
        _type: "span",
        text: "بدأ المركز القومي لبحوث السموم البيئية والسريرية عمله عام 2004، بعد نحو 20 عامًا من جهود التخطيط لإنشاء مركز متخصص في مجال السموم.",
      },
    ],
  },
  {
    _key: "default-p2",
    _type: "block",
    style: "normal",
    children: [
      {
        _key: "default-p2-c1",
        _type: "span",
        text: "وقبل إنشاء المركز، كانت حالات التسمم تُدار من خلال وحدة صغيرة تابعة لقسم طب المهنة والبيئة، والذي كان يُعرف سابقًا بقسم الطب الصناعي والأمراض المهنية.",
      },
    ],
  },
  {
    _key: "default-p3",
    _type: "block",
    style: "normal",
    children: [
      {
        _key: "default-p3-c1",
        _type: "span",
        text: "كانت حالات التسمم تُحال من قسم الطوارئ الرئيسي بمستشفى قصر العيني إلى المركز لتلقي الرعاية المتخصصة، وقد تم علاج أكثر من 5,000 حالة وفقًا للسجلات الرسمية خلال تلك الفترة.",
      },
    ],
  },
  {
    _key: "default-p4",
    _type: "block",
    style: "normal",
    children: [
      {
        _key: "default-p4-c1",
        _type: "span",
        text: "ويشغل المركز حاليًا ثلاثة طوابق من المبنى، ويستقبل ويدير ما يقارب 13,000 حالة سنويًا، بينما تجاوز إجمالي الحالات التي تم التعامل معها منذ إنشائه 250,000 حالة.",
      },
    ],
  },
];

const defaultHighlights = [
  {
    value: "2004",
    label: "عام بدء عمل المركز",
    icon: "calendar",
  },
  {
    value: "+250,000",
    label: "حالة تم التعامل معها منذ إنشاء المركز",
    icon: "users",
  },
  {
    value: "16,178",
    label: "حالة تم التعامل معها خلال عام 2025",
    icon: "activity",
  },
  {
    value: "3",
    label: "طوابق يشغلها المركز",
    icon: "building-2",
  },
];

export function About({ data }: AboutProps) {
  const eyebrow = data?.eyebrow || "عن المركز";
  const title =
    data?.title || "خبرة متخصصة تمتد لأكثر من عقدين في مجال السموم";
  const description =
    data?.description ||
    "أُنشئ المركز القومي لبحوث السموم البيئية والسريرية وبدأ العمل عام 2004، بعد نحو 20 عامًا من جهود التخطيط، بهدف توفير رعاية متخصصة لحالات التسمم وإدارة الحالات التي تحتاج إلى خبرات متخصصة في مجال السموم.";
  const history = data?.history && data.history.length > 0 ? data.history : defaultHistory;
  const highlights =
    data?.highlights && data.highlights.length > 0
      ? data.highlights
      : defaultHighlights;
  const teamDescription =
    data?.teamDescription ||
    "يضم المركز أطباء من خريجي كلية الطب بجامعة القاهرة، ويحملون درجات علمية عليا في طب المهنة والبيئة، والطب الشرعي والسموم، أو علم الأدوية الإكلينيكي من الكلية نفسها.";

  const imageUrl = data?.image?.asset?.url;
  const imageAlt =
    data?.image?.alt ||
    "المركز القومي لبحوث السموم البيئية والسريرية بجامعة القاهرة";

  return (
    <section id="about" className="py-20 md:py-28 bg-white border-t border-neutral-100 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Visual / Image Frame Column (Desktop Right in RTL) */}
          <div className="lg:col-span-5 order-first lg:order-last relative lg:sticky lg:top-28">
            <div className="relative rounded-2xl border border-neutral-200/90 bg-neutral-50 p-3 sm:p-4 shadow-sm overflow-hidden group">
              <div className="relative aspect-[4/3] sm:aspect-[4/3] w-full rounded-xl overflow-hidden bg-neutral-100 flex items-center justify-center">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  /* Institutional Tasteful SVG Visual Placeholder */
                  <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200/60 p-6 flex flex-col justify-between items-center text-center">
                    <div className="w-full flex justify-between items-center opacity-40 text-neutral-400">
                      <span className="text-xs font-mono">NCECTR • CAIRO UNIV</span>
                      <Building2 className="w-5 h-5" />
                    </div>

                    <div className="my-auto flex flex-col items-center">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-center justify-center mb-4 text-neutral-800">
                        <Building2 className="w-8 h-8 stroke-[1.5]" />
                      </div>
                      <h4 className="text-base font-bold text-neutral-800 mb-1">
                        المركز القومي لبحوث السموم
                      </h4>
                      <p className="text-xs text-neutral-500 font-medium">
                        مستشفيات جامعة القاهرة - قصر العيني
                      </p>
                    </div>

                    <div className="w-full border-t border-neutral-200/80 pt-3 flex items-center justify-between text-xs text-neutral-500">
                      <span>تأسس عام 2004</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-neutral-700">
                        <Building className="w-3.5 h-3.5" /> 3 طوابق
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-bold text-neutral-700 mb-4 tracking-wide">
              <span>{eyebrow}</span>
            </div>

            {/* H2 Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-neutral-900 leading-tight mb-6 tracking-tight">
              {title}
            </h2>

            {/* Lead Description */}
            <p className="text-lg md:text-xl text-neutral-800 font-medium leading-relaxed mb-8 border-r-2 border-neutral-900 pr-4">
              {description}
            </p>

            {/* History Block / Rich Text */}
            <div className="space-y-4 text-neutral-600 mb-8 border-t border-neutral-100 pt-6">
              <PortableText value={history} components={portableTextComponents} />
            </div>

            {/* Medical Team Card */}
            <div className="p-5 md:p-6 bg-neutral-50/90 rounded-2xl border border-neutral-200/80 flex items-start gap-4 shadow-sm">
              <div className="p-2.5 bg-white rounded-xl border border-neutral-200 text-neutral-800 shrink-0">
                <GraduationCap className="w-6 h-6 stroke-[1.75]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-neutral-900">
                  الكادر الطبي والفريق المتخصص
                </h3>
                <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {teamDescription}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights / Key Facts Grid */}
        <div className="mt-16 md:mt-20 pt-12 border-t border-neutral-200/80">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {highlights.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Info;
              return (
                <div
                  key={index}
                  className="flex flex-col justify-between p-5 md:p-6 bg-neutral-50/50 rounded-2xl border border-neutral-200/70 hover:border-neutral-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl sm:text-4xl lg:text-4xl font-black text-neutral-900 tracking-tight font-sans">
                      {item.value}
                    </span>
                    <div className="p-2 bg-white rounded-lg border border-neutral-200/80 text-neutral-600">
                      <IconComponent className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>
                  <div className="border-t border-neutral-200/60 pt-3 mt-1">
                    <p className="text-xs sm:text-sm font-semibold text-neutral-700 leading-snug">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
