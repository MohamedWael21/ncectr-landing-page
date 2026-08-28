import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";

const FOOTER_TITLE = "المركز القومي للسموم الإكلينيكية والبيئية";

const FOOTER_NAV = [
  { title: "الرئيسية", href: "#home" },
  { title: "عن المركز", href: "#about" },
  { title: "الخدمات", href: "#services" },
  { title: "التدريب", href: "#training" },
  { title: "تواصل معنا", href: "#contact" },
] as const;

const PHONE = "+20 2 23640402";
const ADDRESS = "قصر العيني – كلية الطب، المنيل، القاهرة، 11956، مصر";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0C0E] text-white border-t border-[#22252A]">
      <Container className="py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-lg font-bold leading-snug text-white">
              {FOOTER_TITLE}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              كلية الطب – {SITE_CONFIG.universityAr}
            </p>
          </div>

          {/* Navigation */}
          <nav
            className="md:col-span-3"
            aria-label="روابط التذييل"
          >
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-4">
              روابط سريعة
            </p>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded px-1"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              بيانات التواصل
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
                <span className="leading-relaxed">{ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                <a
                  href={`tel:${PHONE.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded px-1"
                  dir="ltr"
                  aria-label={`اتصل بالمركز على الرقم ${PHONE}`}
                >
                  {PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-slate-500 text-center leading-relaxed">
            © {year} {FOOTER_TITLE} – {SITE_CONFIG.universityAr}. جميع الحقوق
            محفوظة.
          </p>
        </div>
      </Container>
    </footer>
  );
}
