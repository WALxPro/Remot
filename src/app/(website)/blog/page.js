
import { BlogArticles } from "@/components/website/sections/blog/BlogArticles";
import { BlogHero } from "@/components/website/sections/blog/BlogHero";

import { getPublishedBlogs } from "@/server/modules/blog/blog.service";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog",

  description:
    "Explore insights, creative inspiration, industry trends, and practical guides on branding, design, web development, and digital solutions from Studio Remot.",

  openGraph: {
    title: "Blog | Studio Remot",
    description:
      "Discover the latest creative insights, design trends, and digital strategies from Studio Remot.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Blog | Studio Remot",
    description:
      "Discover creative insights, industry trends, and digital inspiration from Studio Remot.",
  },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogs();

  return (
    <div className="bg-background">
      <BlogHero />
      <BlogArticles posts={posts} />
    </div>
  );
}
