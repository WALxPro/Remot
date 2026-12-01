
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
    return {};
  }

  return {
    title: `${service.title} Services`,
    description: service.hero.description,

    alternates: {
      canonical: `/services/${service.slug}`,
    },

    openGraph: {
      title: `${service.title} Services`,
      description: service.hero.description,
      type: "website",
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
