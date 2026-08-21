import React from "react";
import {
  House,
  Info,
  BriefcaseBusiness,
  GraduationCap,
  BarChart3,
  Phone,
  CircleHelp,
  LucideProps,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  home: House,
  info: Info,
  briefcase: BriefcaseBusiness,
  "graduation-cap": GraduationCap,
  "bar-chart-3": BarChart3,
  phone: Phone,
};

export function getDynamicIcon(iconName?: string, props: LucideProps = {}) {
  if (!iconName) return null;
  const NormalizedName = iconName.trim().toLowerCase();
  const IconComponent = iconMap[NormalizedName] || CircleHelp;
  return <IconComponent {...props} />;
}
