export interface CtaData {
  label: string;
  href: string;
}

export interface NavItemData {
  title: string;
  href: string;
  icon?: string;
  isVisible?: boolean;
  order?: number;
}

export interface SanityImageData {
  asset?: {
    _id: string;
    url: string;
  };
  alt?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface NavigationData {
  brandName?: string;
  brandSubtitle?: string;
  logo?: SanityImageData;
  items?: NavItemData[];
  cta?: CtaData;
}

export interface HeroImageData {
  asset?: {
    _id: string;
    url: string;
  };
  alt?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface HeroData {
  title?: string;
  description?: string;
  primaryCta?: CtaData;
  secondaryCta?: CtaData;
  image?: HeroImageData;
}

export interface AboutHighlightData {
  value: string;
  label: string;
  icon: string;
}

export interface AboutData {
  eyebrow?: string;
  title?: string;
  description?: string;
  history?: any[];
  highlights?: AboutHighlightData[];
  teamDescription?: string;
  image?: SanityImageData;
}

