"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldLabel, Input, Textarea } from "@/components/ui/field";
import { contactContent, enquiryFields } from "@/content/contact";
import styles from "./contact.module.css";

export function EnquiryPreview() {
  const [ready, setReady] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  function updateReadiness(event: FormEvent<HTMLDivElement>) {
    const fields = event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
    setReady(Array.from(fields).every((field) => field.validity.valid && (!field.required || field.value.trim() !== "")));
    setShowConfirmation(false);
  }

  return (
    <>
      <p id="enquiry-preview-note" className={styles.previewNotice}>{contactContent.formStatus}</p>
      <div className={styles.fields} role="group" aria-label="Enquiry fields" aria-describedby="enquiry-preview-note" onChange={updateReadiness}>
        {enquiryFields.map(({ id, label, type, required }) => (
          <FieldLabel key={id} className={type === "textarea" ? styles.wide : undefined}>
            <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
            {type === "textarea" ? <Textarea required={required} autoComplete="off" />
              : <Input type={type} required={required} autoComplete="off" />}
          </FieldLabel>
        ))}
      </div>
      <Button variant="primary" className={`${styles.action} ${styles.sendAction}`} disabled={!ready} onClick={() => setShowConfirmation(true)}>
        Send message <ArrowRight aria-hidden="true" focusable="false" size={16} />
      </Button>
      <span role="status" className={styles.previewNotice}>
        {showConfirmation && "Preview complete. No message was sent."}
      </span>
    </>
  );
}
