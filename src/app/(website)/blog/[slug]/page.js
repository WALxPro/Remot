
import { cache } from "react";
import { notFound } from "next/navigation";

import { BlogDetailHero } from "@/components/website/sections/blog/BlogDetailHero";
import { BlogContent } from "@/components/website/sections/blog/BlogContent";
import { getPublishedBlogBySlug } from "@/server/modules/blog/blog.service";

export const dynamic = "force-dynamic";

const getPost = cache(getPublishedBlogBySlug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const title = post.metaTitle?.trim() || post.title;

  const description =
    post.metaDescription?.trim() ||
    post.description?.trim() ||
    `Read ${post.title} on the Studio Remot blog.`;

  const images = post.featuredImage?.startsWith("https://")
    ? [{ url: post.featuredImage, alt: post.title }]
    : [];

  return {
    title: {
      absolute: title,
    },

    description,

    openGraph: {
      title,
      description,
      type: "article",
      siteName: "Studio Remot",
      locale: "en_US",
      images,
      publishedTime: post.publishedAt
        ? new Date(post.publishedAt).toISOString()
        : undefined,
      modifiedTime: post.updatedAt
        ? new Date(post.updatedAt).toISOString()
        : undefined,
    },

    twitter: {
      card: images.length ? "summary_large_image" : "summary",
      title,
      description,
      images: images.map((image) => image.url),
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-background">
      <article>
        <BlogDetailHero post={post} />
        <BlogContent content={post.content} />
      </article>
    </div>
  );
}
