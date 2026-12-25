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
  // Official Google Maps embed URL (from the GMB listing)
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232176.0357485322!2d46.717601569434294!3d24.597803365270586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x825198be79af8531%3A0x56bfae07c3b81b14!2z2KfZhNio2YrYqiDYp9mE2KPYrti22LEgLSDYqtmN2LPZitmCINit2K_Yp9im2YI!5e0!3m2!1sen!2ssa!4v1798197069741!5m2!1sen!2ssa",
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
  return site.mapEmbedSrc;
}

export function mapDirectionsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}

export function mapRouteUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;
}

// Google review request link — opens the GMB listing so a customer can write a review.
export const reviewUrl = site.googleBusinessUrl;
