# EmailJS Setup Guide

## Integration files

Created:

- `src/lib/email.js` — the single EmailJS browser provider function.
- `src/hooks/useFormSubmit.js` — reusable async submission and status hook.
- `test/forms-email.test.js` — mocked EmailJS/form submission tests.
- `audit/EMAILJS_SETUP.md` — this guide.

Updated:

- `src/components/website/shared/ContactForm.jsx`
- `src/components/website/shared/InquiryForm.jsx` (shared by `GetStartedForm.jsx` and `ContactPopup.jsx`)
- `src/components/website/shared/ContactPopup.jsx` for modal keyboard focus management.
- `src/components/website/ui/FormField.jsx`
- `src/config/website/forms.js` and `src/config/shared/shared.js` for native length limits.
- `src/utils/formSubmission.js` to keep using `collectAndPrepareFormPayload` and remove payload logging.
- `.env.example`, `package.json`, and `package-lock.json`.
- `audit/FRONTEND_FORMS_REFACTOR.md`

No backend contact endpoint, SMTP/server email module, or server route was added.

## EmailJS dashboard setup

1. Create/sign in to an EmailJS account and connect the initial Gmail account from **Email Services**. Use the dashboard's Google authorization flow; do not put Gmail credentials in this repository.
2. Create one email template. Set its **To Email/recipient** to a fixed address in the dashboard. Do not populate the recipient from a form parameter.
3. Use the template variables below. Set the reply-to address to `{{email}}` in the dashboard if replies should go to the submitter; keep the actual recipient fixed.
4. Copy the service ID, template ID, and account public key to the local environment as described below.
5. In the EmailJS account security settings, whitelist only the deployed website origin(s). Add localhost origins only for local development; remove unnecessary origins before production.
6. Test the service/template in the dashboard using an explicitly authorized dummy recipient and dummy form values. No automated test in this repository sends an email.

CAPTCHA is intentionally deferred for this release. It may be introduced later if spam becomes a problem; there is no CAPTCHA code or configuration in this integration.

The dashboard's security configuration and connected Gmail account have **not** been verified as part of this repository change.

## Template variables

The provider sends exactly these six template variables. The automated test asserts this payload shape. The live EmailJS template has not been configured or verified; configure it with these names:

| Variable | Value |
| --- | --- |
| `{{name}}` | Contact `firstName` or inquiry `name`, normalized to `name` |
| `{{email}}` | Submitter email |
| `{{phone}}` | Phone value, or empty string when the form has no phone field |
| `{{service}}` | Service value, or empty string when absent |
| `{{message}}` | Message value, or empty string when absent |
| `{{formType}}` | `contact`, `get-started`, or `popup` |

## Environment

Set these values in an ignored local environment file (for example `.env.local`) and in the deployment environment. All three are intentionally blank in `.env.example`:

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

These are browser-visible configuration values. EmailJS's public key is designed to be exposed. Never use a private key, Gmail password, or SMTP password here. Restart the Next.js process after changing environment values.

## Gmail and future domain-email migration

Gmail is the initial connected service. EmailJS documents personal email services as suitable for development or very low volume; provider quotas, spam classification, and sending limits still apply.

To migrate later, connect a suitable domain email or transactional email service in the EmailJS dashboard, test its authorization and sender configuration, and update the service ID in deployment configuration. Keep the existing template (or update it in the dashboard as needed), fixed recipient, form fields, and `src/lib/email.js` interface unchanged. A domain-based transactional provider is preferable for production volume and reputation. Never place domain mailbox credentials in frontend configuration.

## Security and delivery limitations

- Keep the dashboard recipient fixed. The browser does not choose the recipient.
- Whitelist the exact production origin in EmailJS; an origin allowlist is not a complete abuse-prevention mechanism.
- Browser-side throttling and native validation can both be bypassed. Spam protection remains limited without CAPTCHA or server-side controls; CAPTCHA is intentionally deferred and may be added later if spam becomes a problem.
- The SDK applies a 10-second per-ID throttle (`remot-inquiry-forms`). This is local browser throttling and can be bypassed; it is not a server-enforced rate limit.
- EmailJS accepting a request is not proof of inbox delivery. Delivery can still fail, be delayed, or land in spam.
- Browser-native validation and input length limits improve the form experience but can be bypassed; they are not server-side validation. This frontend-only phase has no server-side validation or rate limiting.
- The browser sends inquiry values to EmailJS. Do not log customer values or expose provider secrets.

## Newsletter and pricing remain pending

- Newsletter subscriptions need an approved subscription/consent workflow, subscription state, unsubscribe handling, and a suitable mailing-list provider/template. Do not route newsletter addresses through the ordinary inquiry template.
- Pricing needs approved requirements for quote calculation, package selection, payment/checkout, and any booking behavior. It remains disconnected from EmailJS and has no invented payment behavior.

## Verification results

### Automated

- `npm run test:forms` — passed, 4 tests. SDK requests are mocked; tests cover the exact normalized template parameters/form type, missing configuration, retaining values after an SDK rejection, and duplicate-submit prevention.
- Targeted ESLint on changed integration and test files — passed.
- `npm run lint` — passed.
- `npm run build` — passed; all existing static and dynamic routes generated.
- No real email was sent by automated tests.
- `npm audit` reports two dependency-tree findings: one critical transitive `cross-spawn` finding and one moderate direct `sanitize-html` finding. The EmailJS install did not change those dependency versions; remediation is outside this form-integration change.

### Browser

- Desktop/mobile contact form checked in a local browser with EmailJS config blank: desktop controls retained 53px input/select and 180px message heights; mobile had no horizontal overflow. Keyboard tab order reached First Name, Email, Phone Number, Service, Message, then Send.
- Desktop/mobile Get Started form checked: 52px input and 64px submit control at both tested widths; no horizontal overflow. Keyboard tab order reached Name, Email, Phone, then Send.
- Desktop/mobile Contact Popup checked: 44px input and 50px submit control at both tested widths; no horizontal overflow. Keyboard focus starts at Name, cycles through Email, Phone, Send, and Close popup without escaping the dialog, Escape closes it, and focus returns to its opener.
- Forms were not submitted in the browser. The EmailJS environment values were explicitly blank for this check.
- No submission to a configured EmailJS account or inbox delivery test has been performed.

Real delivery testing requires explicit authorization and dummy submissions after the account/template are configured.
