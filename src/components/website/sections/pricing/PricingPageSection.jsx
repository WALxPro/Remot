import { PricingPlans } from "@/components/website/shared/PricingPlans";
import { PRICING } from "@/config/website/pricing/pricing";

export function PricingPageSection() {
  return (
    <PricingPlans
      pricing={PRICING}
      gridClassName="max-w-[1200px] lg:grid-cols-3"
    />
  );
}