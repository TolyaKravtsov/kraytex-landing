"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { StarBorder } from "@/components/ui/StarBorder";
import { ContactFormField, inputBaseStyle } from "./ContactFormField";
import { ContactFormSuccess } from "./ContactFormSuccess";

const contactSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  message: z.string(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const translations = useTranslations("Contact");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (_formData: ContactFormValues) => {
    setIsSubmitted(true);
  };

  const getInputStyle = (fieldName: string): React.CSSProperties => ({
    ...inputBaseStyle,
    borderBottomColor:
      focusedField === fieldName
        ? "var(--cv-accent)"
        : "var(--cv-border-strong)",
  });

  if (isSubmitted) {
    return <ContactFormSuccess />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: "flex", flexDirection: "column", gap: "24px" }}
      noValidate
    >
      <ContactFormField
        errorMessage={
          errors.name ? translations("form.nameRequired") : undefined
        }
      >
        <input
          {...register("name")}
          placeholder={translations("form.namePlaceholder")}
          style={getInputStyle("name")}
          onFocus={() => setFocusedField("name")}
          onBlur={() => setFocusedField(null)}
          aria-invalid={errors.name ? "true" : "false"}
        />
      </ContactFormField>
      <ContactFormField
        errorMessage={
          errors.company ? translations("form.companyRequired") : undefined
        }
      >
        <input
          {...register("company")}
          placeholder={translations("form.companyPlaceholder")}
          style={getInputStyle("company")}
          onFocus={() => setFocusedField("company")}
          onBlur={() => setFocusedField(null)}
          aria-invalid={errors.company ? "true" : "false"}
        />
      </ContactFormField>
      <ContactFormField
        errorMessage={
          errors.email
            ? errors.email.type === "invalid_string"
              ? translations("form.emailInvalid")
              : translations("form.emailRequired")
            : undefined
        }
      >
        <input
          {...register("email")}
          type="email"
          placeholder={translations("form.emailPlaceholder")}
          style={getInputStyle("email")}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          aria-invalid={errors.email ? "true" : "false"}
        />
      </ContactFormField>
      <div>
        <textarea
          {...register("message")}
          placeholder={translations("form.messagePlaceholder")}
          rows={4}
          style={{
            ...getInputStyle("message"),
            resize: "vertical",
            lineHeight: 1.6,
          }}
          onFocus={() => setFocusedField("message")}
          onBlur={() => setFocusedField(null)}
        />
      </div>
      <StarBorder
        type="submit"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: "pointer",
          alignSelf: "flex-start",
        }}
      >
        {translations("form.submit")}
      </StarBorder>
    </form>
  );
}
