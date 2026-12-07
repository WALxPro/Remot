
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

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.description,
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
