
import "server-only";
import { z } from "zod";
import sanitizeHtml from "sanitize-html";

import * as blogRepository from "./blog.repository";
import { generateBlogSlug } from "@/utils/generateBlogSlug";
import { sanitizeBlogContent } from "@/server/utils/sanitizeBlogContent";

import {
  createBlogSchema,
  updateBlogSchema,
  blogSlugSchema,
} from "./blog.schema";

const paginationInteger = (max, defaultValue) =>
  z
    .string()
    .regex(/^[0-9]+$/, "Must be a positive integer")
    .transform(Number)
    .pipe(z.number().int().min(1).max(max))
    .prefault(String(defaultValue));

const paginationSchema = z.object({
  page: paginationInteger(10000, 1),

  limit: paginationInteger(100, 10),

  search: z
    .string()
    .trim()
    .max(255)
    .refine(
      (value) => !value.includes("\u0000"),
      { message: "Null characters are not allowed" }
    )
    .default(""),
});


function sanitizeContent(content) {
  const sanitized = sanitizeBlogContent(content);

  const plainText = sanitizeHtml(sanitized, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&nbsp;|&#160;|&#xA0;/gi, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();

  const hasImage = /<img\b[^>]*\bsrc="[^"]+"/i.test(
    sanitized
  );

  if (!plainText && !hasImage) {
    throw new z.ZodError([
      {
        code: "custom",
        path: ["content"],
        message: "Blog content cannot be empty",
      },
    ]);
  }

  return sanitized;
}


function generateSlug(title) {
  return blogSlugSchema.parse(
    generateBlogSlug(title) || "blog"
  );
}

function slugConflictError() {
  return new z.ZodError([
    {
      code: "custom",
      path: ["slug"],
      message: "This slug is already in use",
    },
  ]);
}

async function ensureSlugAvailable(
  slug,
  currentSlug = null
) {
  const existingBlog =
    await blogRepository.findBlogBySlug(slug);

  if (
    existingBlog &&
    existingBlog.slug !== currentSlug
  ) {
    throw slugConflictError();
  }
}

async function generateUniqueSlug(title) {
  const baseSlug = generateSlug(title);

  let slug = baseSlug;
  let counter = 2;

  while (true) {
    const existingBlog =
      await blogRepository.findBlogBySlug(slug);

    if (!existingBlog) {
      return slug;
    }

    const suffix = `-${counter}`;

    slug = `${baseSlug
      .slice(0, 255 - suffix.length)
      .replace(/-+$/g, "")}${suffix}`;

    counter++;
  }
}


export async function createBlog(data) {
  const validatedData = createBlogSchema.parse(data);

  let slug = validatedData.slug;

  if (slug) {
    await ensureSlugAvailable(slug);
  } else {
    slug = await generateUniqueSlug(
      validatedData.title
    );
  }

  return blogRepository.createBlog({
    ...validatedData,
    slug,
    content: sanitizeContent(validatedData.content),
  });
}


export async function getBlogs(query = {}) {
  const validatedQuery = paginationSchema.parse(query);

  return blogRepository.findAllBlogs(validatedQuery);
}


export async function getBlogBySlug(slug) {
  const validatedSlug = blogSlugSchema.parse(slug);

  return blogRepository.findBlogBySlug(validatedSlug);
}


export async function getPublishedBlogs() {
  return blogRepository.findPublishedBlogs();
}


export async function getPaginatedPublishedBlogs({
  page = "1",
  limit = "12",
} = {}) {
  const validatedQuery = paginationSchema.parse({
    page: String(page),
    limit: String(limit),
  });

  return blogRepository.findPaginatedPublishedBlogs({
    page: validatedQuery.page,
    limit: validatedQuery.limit,
  });
}


export async function getPublishedBlogBySlug(slug) {
  const result = blogSlugSchema.safeParse(slug);

  if (!result.success) {
    return null;
  }

  const blog = await blogRepository.findPublishedBlogBySlug(
    result.data
  );

  if (!blog) {
    return null;
  }

  return {
    ...blog,
    content: sanitizeBlogContent(blog.content),
  };
}


export async function getRelatedPublishedBlogs(category, slug) {
  return blogRepository.findRelatedPublishedBlogs(
    category,
    slug
  );
}


export async function getPublishedBlogSitemapEntries() {
  return blogRepository.findPublishedBlogSitemapEntries();
}

export async function updateBlogBySlug(slug, data) {
  const validatedSlug = blogSlugSchema.parse(slug);
  const updates = updateBlogSchema.parse(data);

  const existingBlog =
    await blogRepository.findBlogBySlug(validatedSlug);

  if (!existingBlog) {
    return null;
  }

  if (
    updates.slug !== undefined &&
    updates.slug !== existingBlog.slug
  ) {
    await ensureSlugAvailable(
      updates.slug,
      existingBlog.slug
    );
  }

  if (updates.content !== undefined) {
    updates.content = sanitizeContent(updates.content);
  }

  return blogRepository.updateBlogBySlug(
    validatedSlug,
    updates
  );
}

export async function deleteBlogBySlug(slug) {
  const validatedSlug = blogSlugSchema.parse(slug);

  return blogRepository.deleteBlogBySlug(validatedSlug);
}
