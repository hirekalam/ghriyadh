import type { Metadata, Viewport } from "next";
import { Tajawal, Manrope, El_Messiri } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import StickyBar from "@/components/sticky-bar";
import Preloader from "@/components/preloader";
import ScrollProgress from "@/components/scroll-progress";
import BackToTop from "@/components/back-to-top";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import { websiteJsonLd } from "@/lib/jsonld";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const elMessiri = El_Messiri({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-el-messiri",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#052B12",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: `${site.name} | ${site.nameAr}`,
  icons: {
    icon: [{ url: "/favicon.webp", type: "image/webp" }],
    shortcut: [{ url: "/favicon.webp", type: "image/webp" }],
    apple: [{ url: "/favicon.webp", type: "image/webp" }],
  },
  title: "تنسيق حدائق بالرياض | البيت الأخضر Green House",
  description:
    "تصميم وتنسيق الحدائق والمساحات الخارجية في الرياض. خدمات متكاملة تشمل تنسيق الحدائق والجلسات الخارجية والشلالات والنوافير وشبكات الري وتركيب الثيل.",
  keywords: [
    "تنسيق حدائق بالرياض",
    "تصميم حدائق بالرياض",
    "شركة تنسيق حدائق بالرياض",
    "تنسيق حدائق فلل",
    "تركيب ثيل صناعي بالرياض",
  ],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: site.url,
    siteName: `${site.name} | ${site.nameAr}`,
    title: "البيت الأخضر | Green House — تنسيق حدائق بالرياض",
    description:
      "حلول مدروسة للمساحات الخارجية في الرياض. تصميم وتنسيق يجمع بين الجمال والوظيفة ويناسب المناخ السعودي.",
  },
  other: {
    "geo.region": site.regionCode,
    "geo.placename": site.city,
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
    "business:contact_data:street_address": site.streetAddress,
    "business:contact_data:locality": site.city,
    "business:contact_data:region": site.region,
    "business:contact_data:postal_code": site.postalCode,
    "business:contact_data:country_name": site.country,
    "business:contact_data:phone_number": site.phoneTel,
    "business:contact_data:email": site.email,
  },
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const gtmId = "GTM-KPBMKVVB";

  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${manrope.variable} ${elMessiri.variable}`}>
      <body className="font-sans text-ink antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <JsonLd data={websiteJsonLd()} />
        <Preloader />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyBar />
        <BackToTop />
      </body>
    </html>
  );
}
