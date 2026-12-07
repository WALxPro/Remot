# Frontend Forms

## Architecture

- `src/components/website/ui/FormField.jsx` is the shared native field primitive.
- `src/components/website/shared/InquiryForm.jsx` renders the shared name, email, and phone inquiry forms used by Get Started and Contact Popup.
- `src/config/website/forms.js` contains shared inquiry field configuration.
- `src/utils/formSubmission.js` validates and collects form data with `collectAndPrepareFormPayload`.
- `src/hooks/useFormSubmit.js` owns the async submission status, duplicate-submit guard, form reset, and accessible status handling. It receives the submission function as an argument.
- `src/lib/email.js` is the only EmailJS provider integration.
- `src/components/shared-ui/Button.jsx` remains compatible with its existing variants and supports the existing disabled prop.

The existing layouts and field variants remain in place. The Mega Menu, admin/blog functionality, database, shared Button implementation, and server/API routes are outside this integration.

## EmailJS-enabled forms

Contact, Get Started, and Contact Popup submit through the EmailJS provider. Each submission keeps its `formType` (`contact`, `get-started`, or `popup`) for the email template.

The provider maps the Contact form's `firstName` and the inquiry forms' `name` to the same template variable, `name`. Missing optional fields such as phone, service, and message are sent as empty strings. EmailJS configuration is read from the three `NEXT_PUBLIC_EMAILJS_*` variables.

While sending, the submit button and form fields are disabled. The hook prevents duplicate requests immediately, reports sending/success/failure accessibly, and resets the form only after the EmailJS SDK promise resolves. A failure leaves entered values in place. The success notice explicitly says that acceptance by EmailJS does not confirm delivery to the recipient's inbox.

Native browser validation is retained for user experience. It is not server-side validation or a security boundary. Inquiry fields have length limits: name 100 characters, email 254, phone 30, and contact message 2,000.

## Pending forms

- **Newsletter:** remains a UI-only email field. Do not send it as a contact inquiry. It needs an approved subscription workflow, including consent wording, subscription/unsubscribe handling, and an appropriate mailing-list provider/template.
- **Pricing:** remains UI-only. It is not connected to EmailJS and has no pricing calculation, payment, checkout, or booking behavior. Those requirements need approval before integration.

Neither pending form shows a success state or contacts EmailJS.

## Privacy and security

Temporary payload logging has been removed. Do not log customer form values. The EmailJS public key is intended for browser use; it is not a private credential. Do not put an EmailJS private key, Gmail password, or SMTP credential in client code or any `NEXT_PUBLIC_*` variable.

Configure allowed origins and the fixed recipient in the provider dashboard before public deployment. The SDK's 10-second throttle is browser-side convenience only; users can bypass it. Spam protection remains limited without CAPTCHA or server-side controls. CAPTCHA is intentionally deferred for this release and may be added later if spam becomes a problem.

See [EMAILJS_SETUP.md](./EMAILJS_SETUP.md) for dashboard setup, environment values, security steps, migration notes, test results, and remaining limitations.

## Verification

The automated form tests use mocked EmailJS responses; they do not send email. They cover normalized template parameters, missing configuration, failed submission value retention, and duplicate submission prevention.

Actual lint, production build, automated test, and browser layout/keyboard verification results are recorded in [EMAILJS_SETUP.md](./EMAILJS_SETUP.md). No real inbox delivery or EmailJS dashboard configuration is claimed as verified by this code change.
