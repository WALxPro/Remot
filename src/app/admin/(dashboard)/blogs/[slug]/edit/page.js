
import { BlogForm } from "@/components/admin/blogs/BlogForm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/modules/auth/auth.guard";
import { getBlogBySlug } from "@/server/modules/blog/blog.service";
import { blogSlugSchema } from "@/server/modules/blog/blog.schema";

export const metadata = {
  title: "Edit Blog",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditBlogPage({ params }) {
  await requireAdmin();

  const { slug } = await params;
  const result = blogSlugSchema.safeParse(slug);

  if (!result.success) {
    notFound();
  }

  const blog = await getBlogBySlug(result.data);

  if (!blog) {
    notFound();
  }

  return (
    <section className="space-y-8">
      <PageHeader
        title="Edit Blog"
        description="Update your existing blog content and settings."
        backHref="/admin/blogs"
      />
      <BlogForm key={blog.id} initialData={blog} />
    </section>
  );
}
