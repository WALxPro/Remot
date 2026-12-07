
"use client";

import { FormField } from "@/components/website/ui/FormField";
import { Button } from "@/components/shared-ui/Button";
import { sendInquiryEmail } from "@/lib/email";
import { useFormSubmit } from "@/hooks/useFormSubmit";

export function ContactForm({
  fields,
  submitLabel,
}) {
  const { status, isSubmitting, handleSubmit } =
    useFormSubmit(sendInquiryEmail);

  return (
    <form
      onSubmit={(event) => handleSubmit(event, "contact")}
      className="grid grid-cols-1 gap-5 bg-transparent sm:grid-cols-2"
    >
      {fields.map((field) => (
        <FormField
          key={field.name}
          {...field}
          disabled={isSubmitting || field.disabled}
          fullWidth={undefined}
          wrapperClassName={field.fullWidth ? "sm:col-span-2" : ""}
        />
      ))}

      <div className="flex items-center justify-between gap-4 sm:col-span-2">
        <Button
          type="submit"
          variant="white"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : submitLabel}
        </Button>
      </div>
      <div className="sm:col-span-2">
        <p role="status" aria-live="polite" aria-atomic="true">
          {status === "sending" && "Sending your request..."}
          {status === "success" &&
            "Your request was accepted by the email service. This does not confirm inbox delivery."}
        </p>
        {status === "error" && (
          <p role="alert">
            We couldn’t submit your request. Your entries are still here. Please
            try again.
          </p>
        )}
      </div>
    </form>
  );
}
