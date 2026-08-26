// Portable Text block type (covers Sanity block content without pulling in @portabletext/types)
export interface PortableTextSpan {
  _key: string;
  _type: "span";
  text: string;
  marks?: string[];
}

export interface PortableTextBlock {
  _key: string;
  _type: string;
  style?: string;
  children?: PortableTextSpan[];
  markDefs?: Record<string, unknown>[];
}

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

export interface HeroLogoItem {
  _key: string;
  image?: {
    asset?: {
      _id: string;
      url: string;
    };
  };
  alt?: string;
}

export interface HeroData {
  title?: string;
  description?: string;
  primaryCta?: CtaData;
  secondaryCta?: CtaData;
  image?: HeroImageData;
  logos?: HeroLogoItem[];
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
  history?: PortableTextBlock[];
  highlights?: AboutHighlightData[];
  teamDescription?: string;
  image?: SanityImageData;
}

export interface ServiceItem {
  _key: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  isVisible: boolean;
}

export interface ServicesData {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ServiceItem[];
}

export interface TrainingProgram {
  _key?: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  isVisible: boolean;
}

export interface TrainingAudience {
  _key?: string;
  title: string;
  icon: string;
  order: number;
  isVisible: boolean;
}

export interface TrainingCollaboration {
  title?: string;
  description?: string;
}

export interface TrainingData {
  eyebrow?: string;
  title?: string;
  description?: string;
  introduction?: PortableTextBlock[];
  programs?: TrainingProgram[];
  audiences?: TrainingAudience[];
  collaboration?: TrainingCollaboration;
  cta?: CtaData;
}

export interface ContactDetailsData {
  address?: string;
  phone?: string;
  affiliation?: string;
}

export interface ContactFormValidationData {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactFormData {
  title?: string;
  description?: string;
  nameLabel?: string;
  emailLabel?: string;
  phoneLabel?: string;
  subjectLabel?: string;
  messageLabel?: string;
  submitLabel?: string;
  loadingLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  nameValidation?: string;
  emailValidation?: string;
  subjectValidation?: string;
  messageValidation?: string;
  validationMessages?: ContactFormValidationData;
}

export interface ContactMapData {
  enabled?: boolean;
  url?: string;
}

export interface ContactData {
  eyebrow?: string;
  title?: string;
  description?: string;
  contactDetails?: ContactDetailsData;
  form?: ContactFormData;
  map?: ContactMapData;
}


