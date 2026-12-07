
"use client";

import Image from "next/image";

import { NEWSLETTER, SHARED_IMAGES } from "@/config/shared/shared";
import { FormField } from "@/components/website/ui/FormField";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { sendNewsletterEmail } from "@/lib/email";

const NewsletterHeading = ({ title }) => (
  <h2
    id="newsletter-heading"
    className="
      font-sans
      text-[28px]
      font-medium
      uppercase
      leading-[1.1]
      text-foreground
      sm:text-[42px]
      lg:text-[60px]
    "
  >
    {title.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    ))}
  </h2>
);

const NewsletterForm = ({ form }) => {
  const { status, isSubmitting, handleSubmit } =
    useFormSubmit(sendNewsletterEmail);

  return (
    <>
      <form
        onSubmit={(event) => handleSubmit(event, "newsletter")}
        aria-busy={isSubmitting}
        className="
          mt-8
          flex w-full max-w-[950px]
          items-center
          rounded-full
          bg-foreground
          p-[5px]
          sm:mt-12
          sm:p-[8px]
        "
      >
        <FormField
          name="email"
          type="email"
          label="Email address"
          placeholder={form.placeholder}
          autoComplete="email"
          required
          maxLength={254}
          disabled={isSubmitting}
          variant="newsletter"
          wrapperClassName="contents"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="
            flex
            min-h-[40px]
            min-w-[100px]
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-full
            bg-brand-primary
            px-4
            text-[10px]
            font-medium
            text-foreground
            transition-opacity
            hover:opacity-90
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand-primary
            disabled:cursor-not-allowed
            disabled:opacity-60
            sm:min-h-[70px]
            sm:min-w-[260px]
            sm:text-lg
          "
        >
          {isSubmitting ? "Subscribing..." : form.buttonText}
        </button>
      </form>

      <div className="mt-3 text-sm text-foreground sm:text-base">
        <p role="status" aria-live="polite" aria-atomic="true">
          {status === "success" &&
            "Thank you! Your subscription request has been submitted."}
        </p>

        {status === "error" && (
          <p role="alert">
            Unable to submit your email. Please try again.
          </p>
        )}
      </div>
    </>
  );
};

export function NewsletterSection() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="
        bg-transparent
        px-4 py-10
        sm:px-6
        lg:px-10 lg:py-32
      "
    >
      <div
        className="
          relative isolate
          mx-auto flex
          w-full max-w-7xl
          items-center justify-center
          overflow-hidden
          rounded-[33px]
          lg:rounded-[48px]
        "
      >
        <Image
          src={SHARED_IMAGES.newsletter}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="
            -z-10
            object-cover
            object-center
            scale-[1.02]
          "
        />

        <div
          className="
            relative z-10
            flex w-full
            flex-col items-center
            px-5 py-[60px]
            text-center
            sm:px-10 sm:py-[80px]
            lg:py-[100px]
          "
        >
          <NewsletterHeading title={NEWSLETTER.title} />

          <NewsletterForm form={NEWSLETTER.form} />
        </div>
      </div>
    </section>
  );
}
