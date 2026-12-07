"use client";

import { Button } from "@/components/shared-ui/Button";
import { FormField } from "@/components/website/ui/FormField";
import { sendInquiryEmail } from "@/lib/email";
import { useFormSubmit } from "@/hooks/useFormSubmit";

export function InquiryForm({
  formType,
  fields,
  variant = "glass",
  buttonText = "Send",
  buttonClassName = "",
}) {
  const { status, isSubmitting, handleSubmit } =
    useFormSubmit(sendInquiryEmail);

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => handleSubmit(event, formType)}
    >
      {fields.map((field) => (
        <FormField
          key={field.name}
          {...field}
          disabled={isSubmitting || field.disabled}
          variant={variant}
          wrapperClassName="flex flex-col gap-2"
          labelClassName={
            variant === "popup"
              ? "text-sm text-black"
              : "text-[18px] text-white"
          }
        />
      ))}

      <Button
        type="submit"
        disabled={isSubmitting}
        variant={variant === "popup" ? "dark" : "white"}
        className={
          buttonClassName ||
          (variant === "popup"
            ? "mt-2 h-[50px] min-h-[50px] w-full min-w-0 rounded-[5px] text-sm"
            : "mt-3 h-[64px] min-h-[64px] w-full min-w-0 rounded-[8px] text-[18px]")
        }
      >
        {isSubmitting ? "Sending..." : buttonText}
      </Button>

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
    </form>
  );
}
