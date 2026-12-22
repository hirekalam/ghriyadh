import { mapDirectionsUrl, site } from "./site";
import { services } from "./services";
import { neighborhoods } from "./neighborhoods";

export function postalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: site.streetAddress,
    addressLocality: site.city,
    addressRegion: site.region,
    postalCode: site.postalCode,
    addressCountry: site.countryCode,
  };
}

export function geoCoordinatesSchema() {
  return {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "ProfessionalService"],
    "@id": `${site.url}/#localbusiness`,
    name: `${site.nameFullAr} — ${site.name}`,
    alternateName: [`${site.name} - ${site.nameAr}`, site.nameAr, site.name],
    description:
      "تصميم وتنسيق الحدائق والمساحات الخارجية في الرياض، الطريق الدائري الجنوبي، مخرج ٢٢، الرياض 12675، المملكة العربية السعودية. خدمات متكاملة من التصميم إلى التنفيذ لجميع أحياء الرياض.",
    url: site.url,
    telephone: site.phoneTel,
    email: site.email,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/green-house-riyadh-logo.webp`,
    },
    priceRange: "$$",
    currenciesAccepted: "SAR",
    paymentAccepted: "Cash, Bank Transfer",
    image: [
      `${site.url}/images/slider-images/service-landscaping-riyadh.webp`,
      `${site.url}/images/slider-images/service-pergolas-shades.webp`,
    ],
    address: postalAddressSchema(),
    geo: geoCoordinatesSchema(),
    hasMap: [site.googleBusinessUrl, mapDirectionsUrl()],
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: geoCoordinatesSchema(),
      geoRadius: "45000",
    },
    areaServed: [
      {
        "@type": "City",
        name: site.city,
        sameAs: "https://www.wikidata.org/wiki/Q3692",
      },
      {
        "@type": "GeoCircle",
        geoMidpoint: geoCoordinatesSchema(),
        geoRadius: "45000",
      },
      ...neighborhoods.map((area) => ({
        "@type": "Place",
        name: `${area}، ${site.city}`,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات تنسيق الحدائق والمساحات الخارجية في الرياض",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          alternateName: s.titleEn,
          description: s.short,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneTel,
        email: site.email,
        contactType: "customer service",
        areaServed: site.countryCode,
        availableLanguage: ["ar", "en"],
      },
      {
        "@type": "ContactPoint",
        telephone: site.phoneTel,
        contactType: "sales",
        areaServed: site.countryCode,
        availableLanguage: ["ar", "en"],
      },
    ],
    potentialAction: [
      {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${site.url}/contact`,
          inLanguage: "ar-SA",
        },
        name: "حجز معاينة مجانية لتنسيق الحدائق في الرياض",
      },
      {
        "@type": "ReviewAction",
        name: "اكتب تقييماً لشركة بيت الأخضر على جوجل",
        target: {
          "@type": "EntryPoint",
          urlTemplate: site.googleBusinessUrl,
          inLanguage: "ar-SA",
        },
      },
    ],
    parentOrganization: { "@id": `${site.url}/#organization` },
    knowsAbout: [
      "تنسيق الحدائق",
      "تصميم المساحات الخارجية",
      "تركيب الثيل الطبيعي والصناعي",
      "الشلالات والنوافير",
      "شبكات الري",
      "الجلسات الخارجية والبرجولات",
    ],
    sameAs: [site.googleBusinessUrl],
  };
}

export function websiteJsonLd() {
  const brandName = `${site.nameFullAr} — ${site.name}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: brandName,
        inLanguage: "ar-SA",
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        url: site.url,
        name: brandName,
        alternateName: [site.nameAr, site.name],
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/green-house-riyadh-logo.webp`,
        },
        telephone: site.phoneTel,
        email: site.email,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneTel,
          email: site.email,
          contactType: "customer service",
          areaServed: site.countryCode,
          availableLanguage: ["ar", "en"],
        },
        address: postalAddressSchema(),
        location: {
          "@type": "Place",
          name: brandName,
          address: postalAddressSchema(),
          geo: geoCoordinatesSchema(),
          hasMap: [site.googleBusinessUrl, mapDirectionsUrl()],
        },
        sameAs: [site.googleBusinessUrl],
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
}

export function serviceJsonLd(service: {
  title: string;
  titleEn: string;
  short: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    alternateName: service.titleEn,
    description: service.short,
    url: `${site.url}/services/${service.slug}`,
    serviceType: service.titleEn,
    areaServed: [
      {
        "@type": "City",
        name: site.city,
      },
      {
        "@type": "GeoCircle",
        geoMidpoint: geoCoordinatesSchema(),
        geoRadius: "45000",
      },
    ],
    provider: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${site.url}/#localbusiness`,
      name: `${site.nameFullAr} — ${site.name}`,
      telephone: site.phoneTel,
      email: site.email,
      url: site.url,
      address: postalAddressSchema(),
      geo: geoCoordinatesSchema(),
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function blogJsonLd(post: {
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
  category?: string;
}) {
  const publisherName = `${site.nameFullAr} — ${site.name}`;
  const canonical = `${site.url}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "ar",
    image: post.image,
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    ...(post.category ? { articleSection: post.category } : {}),
    author: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: publisherName,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: publisherName,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/green-house-riyadh-logo.webp`,
      },
    },
  };
}
