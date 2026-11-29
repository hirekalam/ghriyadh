export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
  label: string;
  tall?: boolean;
  isInspiration?: boolean;
};

export const galleryCategories = [
  "الكل",
  "حدائق",
  "فلل",
  "جلسات خارجية",
  "شلالات",
  "نوافير",
  "ثيل طبيعي",
  "ثيل صناعي",
  "برجولات",
  "ري",
  "مساحات أسطح",
];

// ملاحظة: هذه الصور تعرض اتجاهات التصميم ومشاريع مماثلة ننفذها.
// لرؤية أعمالنا الفعلية تواصل معنا مباشرة.
export const galleryItems: GalleryItem[] = [
  {
    src: "/images/services/service-landscaping-riyadh.webp",
    alt: "تنسيق حديقة سكنية خضراء بمسطح عشبي — مشروع مماثل ننفذه في الرياض",
    category: "حدائق",
    label: "تنسيق حديقة سكنية",
    tall: true,
  },
  {
    src: "/images/services/service-villa-landscaipng-riyadh.webp",
    alt: "تنسيق حديقة فيلا حديثة بمساحة خارجية منسقة — مشروع مماثل بالرياض",
    category: "فلل",
    label: "مساحة خارجية لفيلا",
  },
  {
    src: "/images/services/service-outdoor-seating.webp",
    alt: "جلسة خارجية عصرية مع مسطح أخضر — مشروع مماثل في الرياض",
    category: "جلسات خارجية",
    label: "جلسة خارجية عصرية",
    tall: true,
  },
  {
    src: "/images/services/service-waterfalls-fountains.webp",
    alt: "نافورة مائية بتصميم معماري حديث في حديقة — مشروع مماثل بالرياض",
    category: "نوافير",
    label: "نافورة بتصميم عصري",
  },
  {
    src: "/images/misc/natural-grass-installation-and-supply.webp",
    alt: "مسطح ثيل طبيعي في حديقة منزلية بالرياض",
    category: "ثيل طبيعي",
    label: "مسطح ثيل طبيعي",
  },
  {
    src: "/images/services/service-walk-pathway-design.webp",
    alt: "ممرات مشاة أنيقة في حديقة راقية — مشروع مماثل بالرياض",
    category: "حدائق",
    label: "حديقة بممرات أنيقة",
    tall: true,
  },
  {
    src: "/images/services/service-pergolas-shades.webp",
    alt: "برجولة توفر الظل لجلسة خارجية — مشروع مماثل بالرياض",
    category: "برجولات",
    label: "برجولة وظلة خارجية",
  },
  {
    src: "/images/services/service-rooftop-spaces.webp",
    alt: "مساحة سطح منسقة بجلسات خارجية — مشروع مماثل بالرياض",
    category: "مساحات أسطح",
    label: "تنسيق سطح خارجي",
    tall: true,
  },
  {
    src: "/images/services/service-artificial-turf-grass-installation.webp",
    alt: "مساحة ثيل صناعي أخضر للحدائق والملاعب — مشروع مماثل في الرياض",
    category: "ثيل صناعي",
    label: "مساحة ثيل صناعي",
  },
  {
    src: "/images/services/service-under-stair-landscaping-riyadh.webp",
    alt: "تنسيق مساحة تحت الدرج بزراعة وتنظيم — مشروع مماثل بالرياض",
    category: "حدائق",
    label: "تنسيق تحت الدرج",
    tall: true,
  },
  {
    src: "/images/services/service-automatic-irrigation-installation-riyadh.webp",
    alt: "نظام ري أوتوماتيكي يعمل على مسطح أخضر — تركيب شبكة ري بالرياض",
    category: "ري",
    label: "نظام ري آلي",
  },
  {
    src: "/images/services/service-planter-boxes.webp",
    alt: "أحواض زراعية منسقة في مساحة خارجية — مشروع مماثل بالرياض",
    category: "فلل",
    label: "أحواض زراعية منسقة",
  },
];
