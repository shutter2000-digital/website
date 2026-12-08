"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Input, Textarea } from "@/components/ui/field";
import { enquiryFields } from "@/content/contact";
import styles from "./contact.module.css";

type FieldId = (typeof enquiryFields)[number]["id"];
type Errors = Partial<Record<FieldId, string>>;

const placeholders: Record<FieldId, string> = {
  name: "Your name",
  email: "you@example.com",
  phone: "Phone number (optional)",
  subject: "How can we help?",
  message: "Share a few details about your enquiry",
};

export function ContactForm({ formStatus }: { formStatus: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [feedback, setFeedback] = useState<{ kind: "error" | "info"; message: string }>();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors: Errors = {};
    let firstInvalidControl: HTMLInputElement | HTMLTextAreaElement | undefined;

    for (const field of enquiryFields) {
      const control = form.elements.namedItem(field.id);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) continue;
      const value = control.value.trim();

      if (field.required && !value) {
        nextErrors[field.id] = `${field.label} is required.`;
      } else if (field.type === "email" && value && control instanceof HTMLInputElement && control.validity.typeMismatch) {
        nextErrors[field.id] = "Enter a valid e-mail address.";
      }
      if (nextErrors[field.id] && !firstInvalidControl) firstInvalidControl = control;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFeedback({ kind: "error", message: "Please correct the highlighted fields." });
      firstInvalidControl?.focus();
      return;
    }

    setFeedback({
      kind: "info",
      message: "Your details passed the form checks. No message was sent; submission is disabled in this preview.",
    });
  }

  function clearFieldError(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    const id = target.id as FieldId;
    setErrors((current) => {
      if (!current[id]) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });
    setFeedback(undefined);
  }

  return (
    <form className={styles.enquiry} onSubmit={handleSubmit} onInput={clearFieldError} noValidate>
      <p className={styles.statusNote} data-error={feedback?.kind === "error"} role={feedback?.kind === "error" ? "alert" : "status"}>
        {feedback?.message ?? formStatus}
      </p>
      <div className={styles.fields}>
        {enquiryFields.map(({ id, label, type, required }) => {
          const error = errors[id];
          const controlProps = {
            id,
            name: id,
            required,
            placeholder: placeholders[id],
            "aria-invalid": error ? true as const : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
          };

          return (
            <FieldLabel key={id} className={type === "textarea" ? styles.wide : undefined} htmlFor={id}>
              <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
              {type === "textarea"
                ? <Textarea {...controlProps} rows={5} />
                : <Input {...controlProps} type={type} autoComplete={id === "name" ? "name" : id === "email" ? "email" : id === "phone" ? "tel" : undefined} />}
              {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
            </FieldLabel>
          );
        })}
      </div>
      <Button variant="primary" type="submit">Check message</Button>
    </form>
  );
}
