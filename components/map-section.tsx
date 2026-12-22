"use client";

import { ExternalLink, Mail, MapPin, Navigation, Phone, Star } from "lucide-react";
import { mapEmbedUrl, mapRouteUrl, reviewUrl, site } from "@/lib/site";
import { trackEvent } from "./analytics";

export default function MapSection() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="card-surface overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <span className="eyebrow-ar">
                <MapPin className="h-4 w-4" />
                موقعنا
              </span>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                نخدم الرياض وجميع أحيائها
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                انطلاقاً من مقرنا على {site.addressShort}، نصل لمعاينة مساحتك
                وتنسيق حديقتك في جميع أحياء جنوب وشمال وشرق وغرب الرياض.
              </p>
              <address className="mt-6 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-3 font-medium text-ink">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand" />
                  <span>{site.address}</span>
                </p>
                <p className="flex items-center gap-3 text-ink">
                  <Phone className="h-4 w-4 shrink-0 text-brand" />
                  <a
                    href={`tel:${site.phoneTel}`}
                    dir="ltr"
                    onClick={() => trackEvent("phone_click", { label: "map-section" })}
                    className="font-semibold hover:text-brand hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3 text-ink">
                  <Mail className="h-4 w-4 shrink-0 text-brand" />
                  <a
                    href={`mailto:${site.email}`}
                    dir="ltr"
                    className="hover:text-brand hover:underline"
                  >
                    {site.email}
                  </a>
                </p>
              </address>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href={site.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("map_interaction", { label: "open-maps" })}
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  فتح الموقع على خرائط جوجل
                </a>
                <a
                  href={mapRouteUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("map_interaction", { label: "get-directions" })}
                  className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand hover:underline"
                >
                  <Navigation className="h-4 w-4 text-brand" />
                  الحصول على الاتجاهات
                </a>
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("review_click", { label: "map-section" })}
                  className="inline-flex items-center gap-2 font-semibold text-gold-deep hover:text-brand hover:underline"
                >
                  <Star className="h-4 w-4 fill-current" />
                  اكتب تقييماً على جوجل
                </a>
              </div>
            </div>
            <div className="relative min-h-[320px]">
              <iframe
                src={mapEmbedUrl()}
                title={`خريطة موقع ${site.nameFullAr} — ${site.addressShort}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
