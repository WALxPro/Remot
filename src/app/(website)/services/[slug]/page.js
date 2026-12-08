
import { notFound } from "next/navigation";

import {
  getServiceBySlug,
  getServiceSlugs,
} from "@/config/website/service-detail";

import { ServiceDetailPage } from "@/components/website/sections/service-detail/ServiceDetailPage";

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const title = /services?$/i.test(service.title.trim())
    ? service.title.trim()
    : `${service.title.trim()} Services`;

  const description =
    service.hero?.description?.trim() ||
    `Explore professional ${service.title} solutions from Studio Remot.`;

  return {
    title,
    description,

    openGraph: {
      title: `${title} | Studio Remot`,
      description,
      type: "website",
      siteName: "Studio Remot",
      locale: "en_US",
    },

    twitter: {
      card: "summary",
      title: `${title} | Studio Remot`,
      description,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage service={service} />;
}
