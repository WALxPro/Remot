
"use client";

import { SPECIFIC_SERVICES } from "@/config/website/pricing/pricing";
import { Button } from "@/components/shared-ui/Button";
import { FormField } from "@/components/website/ui/FormField";
import { handleFormSubmission } from "@/utils/formSubmission";

const BUTTON_STYLES =
  "flex min-h-[50px] w-full items-center justify-center rounded-[5px] bg-black px-4 text-sm font-medium text-white transition-opacity hover:opacity-90";

const ServiceSelect = ({ services }) => (
  <FormField
      name="service"
      label="Select Service"
      type="select"
      options={services}
      placeholder="Select a service"
      defaultValue=""
      required
      variant="pricing"
      wrapperClassName="space-y-2"
      labelClassName="block text-sm font-medium"
  />
);

const DateSelect = () => (
  <FormField
    name="date"
    label="Select Date"
    type="date"
    required
    variant="pricing"
    wrapperClassName="space-y-2"
    labelClassName="block text-sm font-medium"
  />
);

const PackageActions = () => (
  <div className="flex flex-col gap-4">
    <button type="button" className={BUTTON_STYLES}>
      Total Amount
    </button>

    <button type="button" className={BUTTON_STYLES}>
      Payment Method
    </button>

    {process.env.NODE_ENV === "development" && (
      <Button
        type="submit"
        variant="outline"
        className="min-h-[50px] min-w-0 rounded-[5px] border border-brand-primary bg-transparent text-black"
      >
        Verify Selection
      </Button>
    )}
  </div>
);

export function PricingPackageForm() {
  const { packageTitle, services } = SPECIFIC_SERVICES;

  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={(event) => handleFormSubmission(event, "pricing")}
    >
      <h3 className="font-sans text-[20px] font-semibold sm:text-[24px]">
        {packageTitle}
      </h3>

      <ServiceSelect services={services} />

      <DateSelect />

      <PackageActions />
    </form>
  );
}
