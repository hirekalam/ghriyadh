"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Service } from "@/lib/services";
import { trackEvent } from "./analytics";

export function ServiceCard({
  service,
  trackClick = false,
}: {
  service: Service;
  trackClick?: boolean;
}) {
  return (
    <article className="group card-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-gold">
      <Link
        href={`/services/${service.slug}`}
        className="block"
        onClick={() =>
          trackClick &&
          trackEvent("service_cta_click", { label: service.slug, location: "service-card" })
        }
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241A05]/70 via-[#C9A227]/15 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-90" />
          <span className="absolute inset-x-0 bottom-0 h-1 bg-gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-ink transition-colors group-hover:text-gold-deep">
            {service.title}
          </h3>
          <p className="font-latin mt-1 text-xs font-semibold uppercase tracking-wider text-gold-deep/75">
            {service.titleEn}
          </p>
          <p className="mt-3 leading-relaxed text-muted">{service.short}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-deep transition-colors group-hover:text-brand">
            تعرف على الخدمة
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}
