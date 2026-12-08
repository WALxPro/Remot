
import Link from "next/link";
import { BlogCard } from "@/components/website/sections/blog/BlogCard";

export function BlogArticles({ posts = [], pagination }) {
  const currentPage = pagination?.page ?? 1;
  const totalPages = pagination?.totalPages ?? 0;

  const getPageHref = (page) =>
    page === 1 ? "/blog" : `/blog?page=${page}`;

  return (
    <section
      aria-labelledby="blog-articles-heading"
      className="w-full px-5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <h2
          id="blog-articles-heading"
          className="
            text-center
            font-sans
            text-[clamp(32px,5vw,64px)]
            font-medium
            uppercase
            leading-tight
            text-foreground
          "
        >
          Latest Articles
        </h2>

        {posts.length === 0 ? (
          <p className="mt-12 text-center text-foreground/60">
            No articles have been published yet.
            Please check back soon.
          </p>
        ) : (
          <div
            className="
              mt-12
              grid
              grid-cols-1
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
              lg:gap-8
            "
          >
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            {currentPage > 1 ? (
              <Link
                href={getPageHref(currentPage - 1)}
                className="rounded-lg border border-foreground/20 px-5 py-3 text-foreground transition hover:border-brand-primary hover:text-brand-primary"
              >
                Previous
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="cursor-not-allowed rounded-lg border border-foreground/10 px-5 py-3 text-foreground/30"
              >
                Previous
              </span>
            )}

            <span className="text-sm text-foreground/70">
              Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages ? (
              <Link
                href={getPageHref(currentPage + 1)}
                className="rounded-lg border border-foreground/20 px-5 py-3 text-foreground transition hover:border-brand-primary hover:text-brand-primary"
              >
                Next
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="cursor-not-allowed rounded-lg border border-foreground/10 px-5 py-3 text-foreground/30"
              >
                Next
              </span>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
