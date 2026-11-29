export const site = {
  name: "Green House",
  nameAr: "البيت الأخضر",
  nameFullAr: "شركة بيت الأخضر",
  tagline: "تصميم وتنسيق المساحات الخارجية في الرياض",
  city: "الرياض",
  cityEn: "Riyadh",
  country: "المملكة العربية السعودية",
  // Full verified address — matches Google Business Profile
  address: "شركة بيت الأخضر، بالقرب من منتجع الموسى، 7259 طريق فرع الطريق الدائري الجنوبي، المساني، 2743، الرياض 14711",
  addressShort: "المساني، الرياض 14711",
  streetAddress: "7259 طريق فرع الطريق الدائري الجنوبي",
  district: "المساني",
  postalCode: "14711",
  additionalCode: "2743",
  phoneDisplay: "0557401773",
  phoneTel: "+966557401773",
  whatsapp: "966557401773",
  email: "riyadhgreenhouse@gmail.com",
  url: "https://www.greenhouseriyadh.com",
  // Google Maps query pointing to the exact address
  mapQuery: "شركة بيت الأخضر، 7259 طريق فرع الطريق الدائري الجنوبي، المساني، الرياض",
  mapEmbedQuery: "7259+%D8%B7%D8%B1%D9%8A%D9%82+%D9%81%D8%B1%D8%B9+%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%82+%D8%A7%D9%84%D8%AF%D8%A7%D8%A6%D8%B1%D9%8A+%D8%A7%D9%84%D8%AC%D9%86%D9%88%D8%A8%D9%8A%2C+%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D9%86%D9%8A%2C+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6+14711",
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
  return `https://www.google.com/maps?q=${site.mapEmbedQuery}&output=embed`;
}

export function mapDirectionsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}
