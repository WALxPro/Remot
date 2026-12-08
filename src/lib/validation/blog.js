
import { z } from "zod";

import {
  imageUploadSchema,
  featuredImageUrlSchema,
} from "./image";

export {
  MAX_IMAGE_SIZE,
  ALLOWED_IMAGE_TYPES,
  featuredImageUrlSchema,
} from "./image";

export const BLOG_STATUS_VALUES = [
  "draft",
  "published",
];

export const safeText = () =>
  z.string().refine(
    (value) => !value.includes("\u0000"),
    { message: "Null characters are not allowed" }
  );


export const blogTextFields = {
  title: safeText()
    .trim()
    .min(1, "Title is required")
    .max(255),

  description: safeText()
    .trim()
    .min(1, "Description is required"),

  content: safeText()
    .trim()
    .min(1, "Content is required"),

  category: safeText()
    .trim()
    .min(1, "Category is required")
    .max(100),

  status: z.enum(BLOG_STATUS_VALUES),

  metaTitle: safeText()
    .trim()
    .max(255)
    .nullable()
    .optional(),

  metaDescription: safeText()
    .trim()
    .nullable()
    .optional(),
};

export const blogSlugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(255, "Slug cannot exceed 255 characters")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must contain lowercase letters, numbers and single hyphens only"
  );


const blogFields = z.strictObject({
  ...blogTextFields,

  slug: blogSlugSchema.optional(),

  featuredImage: featuredImageUrlSchema
    .nullable()
    .optional(),
});

export const createBlogSchema = blogFields.extend({
  status: blogFields.shape.status.default("draft"),
});

export const updateBlogSchema = blogFields
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field is required" }
  );


function hasMeaningfulContent(html) {
  if (typeof window === "undefined") {
    return html.trim().length > 0;
  }

  const document = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const text = document.body.textContent
    ?.replace(/\u00a0/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();

  return Boolean(
    text || document.querySelector("img[src]")
  );
}


export const blogFormSchema = z.object({
  ...blogTextFields,

  slug: blogSlugSchema,

  content: blogTextFields.content.refine(
    hasMeaningfulContent,
    "Blog content cannot be empty"
  ),

  featuredImage: z.union([
    imageUploadSchema,
    featuredImageUrlSchema,
    z.null(),
  ]),
});
