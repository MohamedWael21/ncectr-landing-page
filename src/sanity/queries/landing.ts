import { groq } from "next-sanity";

export const NAVIGATION_QUERY = groq`
  *[_type == "navigation"][0] {
    brandName,
    brandSubtitle,
    logo {
      asset-> {
        _id,
        url
      },
      alt,
      hotspot,
      crop
    },
    items[] {
      title,
      href,
      icon,
      isVisible,
      order
    },
    cta {
      label,
      href
    }
  }
`;

export const HERO_QUERY = groq`
  *[_type == "hero"][0] {
    title,
    description,
    primaryCta {
      label,
      href
    },
    secondaryCta {
      label,
      href
    },
    image {
      asset-> {
        _id,
        url
      },
      alt,
      hotspot,
      crop
    }
  }
`;
