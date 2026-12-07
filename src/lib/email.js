
import emailjs from "@emailjs/browser";

const RATE_LIMIT = {
  id: "remot-inquiry-forms",
  throttle: 10_000,
};

function sendEmail(templateId, templateParams, client, rateLimit) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS configuration is incomplete.");
  }

  return client.send(serviceId, templateId, templateParams, {
    publicKey,
    limitRate: rateLimit,
  });
}

export function sendInquiryEmail(payload, client = emailjs) {
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

  const templateParams = {
    name: String(payload.name ?? payload.firstName ?? ""),
    email: String(payload.email ?? ""),
    phone: String(payload.phone ?? ""),
    service: String(payload.service ?? ""),
    message: String(payload.message ?? ""),
    formType: String(payload.formType ?? ""),
  };

  return sendEmail(templateId, templateParams, client, RATE_LIMIT);
}

export function sendNewsletterEmail(payload, client = emailjs) {
  const templateId =
    process.env.NEXT_PUBLIC_EMAILJS_NEWSLETTER_TEMPLATE_ID;

  const email = String(payload.email ?? "").trim();

  if (!email) {
    throw new Error("Email address is required.");
  }

  return sendEmail(templateId, { email }, client, {
    id: "remot-newsletter-form",
    throttle: 10_000,
  });
}
