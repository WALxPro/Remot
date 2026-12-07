"use client";

import { InquiryForm } from "@/components/website/shared/InquiryForm";
import { INQUIRY_FIELDS } from "@/config/website/forms";

export function GetStartedForm() {
  return (
    <div
      className="
        w-full max-w-[572px]
        rounded-[12px]
        border border-white/15
        bg-white/[0.07]
        backdrop-blur-xl
        p-6 sm:p-10
      "
    >
      {/* HEADING */}
      <h2 className="mb-6 font-sans text-[40px] font-normal leading-[1.05] text-white">
        LETS GET

        <span className="block text-[clamp(36px,5vw,56px)] font-semibold text-brand-primary">
          STARTED!
        </span>
      </h2>

      <InquiryForm
        formType="get-started"
        fields={INQUIRY_FIELDS}
        variant="glass"
      />
    </div>
  );
}