import { useCallback, useRef, useState } from "react";
import { collectAndPrepareFormPayload } from "../utils/formSubmission.js";

export function createFormSubmitHandler(submit, setStatus, submittingRef) {
  return async function handleSubmit(event, formType) {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = event.currentTarget;
    const payload = collectAndPrepareFormPayload(form, formType);
    if (!payload) return;

    submittingRef.current = true;
    setStatus("sending");

    try {
      await submit(payload);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  };
}

export function useFormSubmit(submit) {
  const [status, setStatus] = useState("idle");
  const submittingRef = useRef(false);
  const handleSubmit = useCallback(
    (event, formType) =>
      createFormSubmitHandler(submit, setStatus, submittingRef)(
        event,
        formType,
      ),
    [submit],
  );

  return {
    status,
    isSubmitting: status === "sending",
    handleSubmit,
  };
}
