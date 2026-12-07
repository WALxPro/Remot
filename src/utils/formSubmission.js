export function collectAndPrepareFormPayload(form, formType) {
  if (!form.checkValidity()) {
    form.reportValidity();
    return null;
  }

  const payload = { formType };

  for (const [name, value] of new FormData(form).entries()) {
    if (!name) continue;

    if (Object.prototype.hasOwnProperty.call(payload, name)) {
      const currentValue = payload[name];
      payload[name] = Array.isArray(currentValue)
        ? [...currentValue, String(value)]
        : [currentValue, String(value)];
    } else {
      payload[name] = String(value);
    }
  }

  return payload;
}

export function handleFormSubmission(event, formType) {
  event.preventDefault();

  return collectAndPrepareFormPayload(event.currentTarget, formType);
}
