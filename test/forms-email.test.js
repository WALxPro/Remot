import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { sendInquiryEmail } from "../src/lib/email.js";
import { createFormSubmitHandler } from "../src/hooks/useFormSubmit.js";

const EMAILJS_ENV = [
  "NEXT_PUBLIC_EMAILJS_SERVICE_ID",
  "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID",
  "NEXT_PUBLIC_EMAILJS_PUBLIC_KEY",
];
const originalEnv = Object.fromEntries(
  EMAILJS_ENV.map((key) => [key, process.env[key]]),
);
const originalFormData = globalThis.FormData;

class MockFormData {
  entries() {
    return [
      ["firstName", "Sample Person"],
      ["email", "sample@example.test"],
      ["phone", "555-0100"],
    ][Symbol.iterator]();
  }
}

function createForm() {
  return {
    checkValidity: () => true,
    reportValidity() {},
    resetCalls: 0,
    reset() {
      this.resetCalls += 1;
    },
  };
}

function createEvent(form) {
  return {
    currentTarget: form,
    preventDefaultCalls: 0,
    preventDefault() {
      this.preventDefaultCalls += 1;
    },
  };
}

beforeEach(() => {
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID = "service_test";
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID = "template_test";
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY = "public_test";
  globalThis.FormData = MockFormData;
});

afterEach(() => {
  EMAILJS_ENV.forEach((key) => {
    if (originalEnv[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnv[key];
  });
  globalThis.FormData = originalFormData;
});

test("sends normalized template parameters through the mocked SDK", async () => {
  let sendArguments;
  const mockClient = {
    async send(...args) {
      sendArguments = args;
      return { status: 200, text: "OK" };
    },
  };

  const response = await sendInquiryEmail(
    {
      formType: "contact",
      firstName: "Sample Person",
      email: "sample@example.test",
    },
    mockClient,
  );

  assert.deepEqual(response, { status: 200, text: "OK" });
  assert.equal(sendArguments[0], "service_test");
  assert.equal(sendArguments[1], "template_test");
  assert.deepEqual(sendArguments[2], {
    name: "Sample Person",
    email: "sample@example.test",
    phone: "",
    service: "",
    message: "",
    formType: "contact",
  });
  assert.deepEqual(sendArguments[3], {
    publicKey: "public_test",
    limitRate: { id: "remot-inquiry-forms", throttle: 10_000 },
  });

  await sendInquiryEmail(
    { formType: "popup", name: "Inquiry Person", email: "inquiry@example.test" },
    mockClient,
  );
  assert.deepEqual(sendArguments[2], {
    name: "Inquiry Person",
    email: "inquiry@example.test",
    phone: "",
    service: "",
    message: "",
    formType: "popup",
  });
});

test("rejects missing EmailJS configuration without calling the SDK", async () => {
  delete process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  let sendCalled = false;

  assert.throws(
    () => sendInquiryEmail({}, { send: () => { sendCalled = true; } }),
    /EmailJS configuration is incomplete/,
  );
  assert.equal(sendCalled, false);
});

test("preserves values after a failed submission", async () => {
  const form = createForm();
  const statuses = [];
  let sendCalls = 0;
  const mockClient = {
    async send() {
      sendCalls += 1;
      throw new Error("mock EmailJS rejection");
    },
  };
  const handler = createFormSubmitHandler(
    () => sendInquiryEmail({ formType: "get-started" }, mockClient),
    (status) => statuses.push(status),
    { current: false },
  );

  await handler(createEvent(form), "get-started");

  assert.equal(sendCalls, 1);
  assert.equal(form.resetCalls, 0);
  assert.deepEqual(statuses, ["sending", "error"]);
});

test("prevents duplicate submissions while a request is pending", async () => {
  const form = createForm();
  const statuses = [];
  let sendCalls = 0;
  let resolveSend;
  const handler = createFormSubmitHandler(
    () => {
      sendCalls += 1;
      return new Promise((resolve) => {
        resolveSend = resolve;
      });
    },
    (status) => statuses.push(status),
    { current: false },
  );

  const firstRequest = handler(createEvent(form), "popup");
  await handler(createEvent(form), "popup");

  assert.equal(sendCalls, 1);
  assert.deepEqual(statuses, ["sending"]);
  assert.equal(form.resetCalls, 0);

  resolveSend({ status: 200 });
  await firstRequest;

  assert.equal(form.resetCalls, 1);
  assert.deepEqual(statuses, ["sending", "success"]);
});
