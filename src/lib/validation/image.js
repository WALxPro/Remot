
import { z } from "zod";

export const MAX_IMAGE_SIZE_MB = 4;

export const MAX_IMAGE_SIZE =
  MAX_IMAGE_SIZE_MB * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const IMAGE_ACCEPT =
  ALLOWED_IMAGE_TYPES.join(",");

export const IMAGE_TYPE_LABEL = "JPG, PNG, WEBP";

export const isImageFile = (value) =>
  typeof File !== "undefined" &&
  value instanceof File;


export const imageUploadSchema = z
  .file()
  .min(1, "Image cannot be empty")
  .max(
    MAX_IMAGE_SIZE,
    `Image size must not exceed ${MAX_IMAGE_SIZE_MB} MB`
  )
  .mime(
    ALLOWED_IMAGE_TYPES,
    "Only JPEG, PNG and WebP images are allowed"
  );


export const featuredImageUrlSchema = z
  .url()
  .refine((value) => {
    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    if (!cloudName) return false;

    try {
      const url = new URL(value);

      return (
        url.protocol === "https:" &&
        url.hostname === "res.cloudinary.com" &&
        url.port === "" &&
        url.username === "" &&
        url.password === "" &&
        url.pathname.startsWith(
          `/${cloudName}/image/upload/`
        )
      );
    } catch {
      return false;
    }
  }, "Only images from the configured Cloudinary account are allowed");
