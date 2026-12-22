export const site = {
  name: "Green House",
  nameAr: "البيت الأخضر",
  nameFullAr: "شركة بيت الأخضر",
  tagline: "تصميم وتنسيق المساحات الخارجية في الرياض",
  city: "الرياض",
  cityEn: "Riyadh",
  region: "الرياض",
  regionCode: "SA-01",
  country: "المملكة العربية السعودية",
  countryCode: "SA",
  // Full verified address — matches Google Business Profile
  address: "الطريق الدائري الجنوبي، مخرج ٢٢، الرياض 12675، المملكة العربية السعودية",
  addressShort: "الطريق الدائري الجنوبي، مخرج ٢٢، الرياض 12675",
  addressEn: "Southern Ring Road, Exit 22, Riyadh 12675, Saudi Arabia",
  streetAddress: "الطريق الدائري الجنوبي، مخرج ٢٢",
  streetAddressEn: "Southern Ring Road, Exit 22",
  postalCode: "12675",
  geo: {
    latitude: 24.58582,
    longitude: 46.71821,
  },
  phoneDisplay: "0579828370",
  phoneTel: "+966579828370",
  whatsapp: "966579828370",
  email: "riyadhgreenhouse@gmail.com",
  url: "https://www.greenhouseriyadh.com",
  // Google Business Profile (GMB) — verified maps listing of the company.
  // Also doubles as the "write a review" request link.
  googleBusinessUrl: "https://maps.app.goo.gl/aWfyPgM8khBEnSKT7",
  // Google Maps query pointing to the exact verified address
  mapQuery: "الطريق الدائري الجنوبي، مخرج ٢٢، الرياض 12675، المملكة العربية السعودية",
  mapEmbedQuery:
    "%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%82+%D8%A7%D9%84%D8%AF%D8%A7%D8%A6%D8%B1%D9%8A+%D8%A7%D9%84%D8%AC%D9%86%D9%88%D8%A8%D9%8A%D8%8C+%D9%85%D8%AE%D8%B1%D8%AC+%D9%A2%D9%A2%D8%8C+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6+12675%D8%8C+%D8%A7%D9%84%D9%85%D9%85%D9%84%D9%83%D8%A9+%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9+%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9",
};

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/gallery", label: "معرض التصاميم" },
  { href: "/about", label: "من نحن" },
  { href: "/why-us", label: "لماذا البيت الأخضر" },
  { href: "/process", label: "آلية العمل" },
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/blog", label: "المدونة" },
  { href: "/contact", label: "تواصل معنا" },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMsg =
  "السلام عليكم، أرغب في الاستفسار عن خدمات تنسيق الحدائق في الرياض.";

export function mapEmbedUrl() {
  return `https://www.google.com/maps?q=${site.mapEmbedQuery}&hl=ar&z=15&output=embed`;
}

export function mapDirectionsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}

export function mapRouteUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;
}

// Google review request link — opens the GMB listing so a customer can write a review.
export const reviewUrl = site.googleBusinessUrl;
