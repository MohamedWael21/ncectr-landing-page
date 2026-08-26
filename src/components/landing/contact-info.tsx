"use client";

import React from "react";
import { MapPin, Phone, Building2, Landmark, Compass } from "lucide-react";
import { ContactDetailsData, ContactMapData } from "@/types/landing";

interface ContactInfoProps {
  details?: ContactDetailsData;
  map?: ContactMapData;
}

export function ContactInfo({ details, map }: ContactInfoProps) {
  const affiliation = details?.affiliation || "كلية الطب – جامعة القاهرة";
  const address =
    details?.address || "قصر العيني – كلية الطب، المنيل، القاهرة، 11956، مصر";
  const rawPhone = details?.phone || "+20 2 23647545";
  const cleanPhone = rawPhone.replace(/\s+/g, "");

  return (
    <div className="flex flex-col gap-6 h-full justify-between">
      {/* Main Info Card */}
      <div className="bg-[#FFFFFF] border border-[#E2E2DF] rounded-lg p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#525866] uppercase mb-6 pb-3 border-b border-[#EDEDE9]">
          <Landmark className="w-4 h-4 text-[#0B0C0E]" aria-hidden="true" />
          <span>بيانات التواصل المباشر</span>
        </div>

        <ul className="space-y-6 text-[#0B0C0E]">
          {/* Institutional Affiliation */}
          <li className="flex items-start gap-4">
            <div className="p-2.5 rounded-md bg-[#F8F8F6] border border-[#E2E2DF] text-[#0B0C0E] shrink-0 mt-0.5">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-medium text-[#525866]">
                التبعية الأكاديمية
              </span>
              <p className="text-base font-semibold text-[#0B0C0E]">
                {affiliation}
              </p>
            </div>
          </li>

          {/* Address */}
          <li className="flex items-start gap-4">
            <div className="p-2.5 rounded-md bg-[#F8F8F6] border border-[#E2E2DF] text-[#0B0C0E] shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-medium text-[#525866]">
                المقر والعنوان
              </span>
              <p className="text-base font-medium leading-relaxed text-[#0B0C0E]">
                {address}
              </p>
            </div>
          </li>

          {/* Phone */}
          <li className="flex items-start gap-4">
            <div className="p-2.5 rounded-md bg-[#F8F8F6] border border-[#E2E2DF] text-[#0B0C0E] shrink-0 mt-0.5">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-medium text-[#525866]">
                الهاتف المباشر
              </span>
              <a
                href={`tel:${cleanPhone}`}
                className="inline-block text-base font-semibold text-[#0B0C0E] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C0E] rounded px-1 transition-colors"
                dir="ltr"
                aria-label={`اتصل بالمركز على الرقم ${rawPhone}`}
              >
                {rawPhone}
              </a>
            </div>
          </li>
        </ul>
      </div>

      {/* Location / Campus Map Panel */}
      <div className="bg-[#0B0C0E] text-white rounded-lg p-6 sm:p-7 border border-[#1E2024] shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-white/70" aria-hidden="true" />
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              الموقع الجغرافي والوصول
            </span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/90 border border-white/15">
            مُجمع قصر العيني الطبي
          </span>
        </div>

        {map?.enabled && map.url ? (
          <div className="space-y-4">
            <p className="text-xs text-white/80 leading-relaxed">
              يقع المركز القومي للبحوث والمعالجة المقدّمة للسموم داخل حرم كلية الطب جامعة القاهرة بالمنيل، ويسهل الوصول إليه عبر مدخل مستشفيات قصر العيني.
            </p>
            <a
              href={map.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full gap-2.5 px-4 py-3 rounded-md bg-white text-[#0B0C0E] text-sm font-semibold hover:bg-[#F2F2EF] active:bg-[#E2E2DF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="فتح موقع المركز في خرائط جوجل"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>فتح في خرائط جوجل</span>
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-white/80 leading-relaxed">
              يقع المركز القومي للبحوث والمعالجة المقدّمة للسموم داخل حرم كلية الطب جامعة القاهرة بالمنيل، ويسهل الوصول إليه عبر مدخل مستشفيات قصر العيني.
            </p>
            <div className="p-3 rounded bg-white/5 border border-white/10 text-xs text-white/90 space-y-1">
              <div className="font-semibold">ساعات العمل واستقبال الاستفسارات:</div>
              <div className="text-white/70">الأحد – الخميس: 8:30 صباحًا حتى 2:30 ظهرًا</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
