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
    },
    logos[] {
      _key,
      image {
        asset-> {
          _id,
          url
        }
      },
      alt
    }
  }
`;

export const ABOUT_QUERY = groq`
  *[_type == "about"][0] {
    eyebrow,
    title,
    description,
    history,
    highlights[] {
      value,
      label,
      icon
    },
    teamDescription,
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

export const SERVICES_QUERY = groq`
  *[_type == "services"][0] {
    eyebrow,
    title,
    description,
    items[] {
      _key,
      title,
      description,
      icon,
      order,
      isVisible
    }
  }
`;

export const TRAINING_QUERY = groq`
  *[_type == "training"][0] {
    eyebrow,
    title,
    description,
    introduction,
    programs[] {
      _key,
      title,
      description,
      icon,
      order,
      isVisible
    },
    audiences[] {
      _key,
      title,
      icon,
      order,
      isVisible
    },
    collaboration {
      title,
      description
    },
    cta {
      label,
      href
    }
  }
`;

export const CONTACT_QUERY = groq`
  *[_type == "contact"][0] {
    eyebrow,
    title,
    description,
    contactDetails {
      address,
      phone,
      affiliation
    },
    form {
      title,
      description,
      nameLabel,
      emailLabel,
      phoneLabel,
      subjectLabel,
      messageLabel,
      submitLabel,
      loadingLabel,
      successMessage,
      errorMessage,
      nameValidation,
      emailValidation,
      subjectValidation,
      messageValidation
    },
    map {
      enabled,
      url
    }
  }
`;


