
import { AdminCard } from "@/components/admin/ui/AdminCard";
import {
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/ui/AdminField";
import { useFormContext } from "react-hook-form";

export function BlogBasicInfo({ slug, onSlugChange }) {
  const {
    register,
    formState: { errors, isSubmitting },
  } = useFormContext();

  return (
    <AdminCard className="space-y-6">
      <h2 className="font-display text-xl font-bold text-foreground">
        Blog Information
      </h2>

      <AdminField
        label="Blog Title *"
        htmlFor="blog-title"
        error={errors.title?.message}
      >
        <AdminInput
          id="blog-title"
          type="text"
          {...register("title")}
          placeholder="Enter blog title"
          maxLength={255}
          required
          aria-describedby={
            errors.title ? "blog-title-error" : undefined
          }
          aria-invalid={Boolean(errors.title)}
        />
      </AdminField>

      <AdminField
        label="Slug *"
        htmlFor="blog-slug"
        error={errors.slug?.message}
        hint="Automatically generated for new blogs. You can edit it manually for SEO."
      >
        <AdminInput
          id="blog-slug"
          type="text"
          name="slug"
          value={slug}
          onChange={(event) =>
            onSlugChange(event.target.value)
          }
          placeholder="example-blog-slug"
          maxLength={255}
          autoComplete="off"
          spellCheck={false}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.slug)}
          aria-describedby={
            errors.slug ? "blog-slug-error" : undefined
          }
        />

        {slug && (
          <p className="mt-2 break-all text-xs text-foreground/50">
            URL: /blog/{slug}
          </p>
        )}
      </AdminField>

      <AdminField
        label="Short Description *"
        htmlFor="blog-description"
        error={errors.description?.message}
      >
        <AdminTextarea
          id="blog-description"
          {...register("description")}
          placeholder="Write a short description of your blog..."
          rows={4}
          required
          aria-describedby={
            errors.description
              ? "blog-description-error"
              : undefined
          }
          aria-invalid={Boolean(errors.description)}
          className="resize-y"
        />
      </AdminField>
    </AdminCard>
  );
}
