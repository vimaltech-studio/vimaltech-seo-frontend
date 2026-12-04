"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  getFieldClassName,
  isValidEmail,
  isValidWebsiteUrl,
} from "@/lib/form-validation";

interface ContactValues {
  fullName: string;
  businessEmail: string;
  businessName: string;
  websiteUrl: string;
  country: string;
  service: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const initialValues: ContactValues = {
  fullName: "",
  businessEmail: "",
  businessName: "",
  websiteUrl: "",
  country: "",
  service: "",
  message: "",
};

function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.businessEmail.trim()) {
    errors.businessEmail = "Please enter your business email address.";
  } else if (!isValidEmail(values.businessEmail)) {
    errors.businessEmail = "Please enter a valid email address.";
  }
  if (!values.businessName.trim()) {
    errors.businessName = "Please enter your business or organization name.";
  }
  if (values.websiteUrl.trim() && !isValidWebsiteUrl(values.websiteUrl)) {
    errors.websiteUrl =
      "Please enter a valid URL starting with http:// or https://.";
  }
  if (!values.country) {
    errors.country = "Please select your country or target market.";
  }
  if (!values.service) {
    errors.service = "Please select the SEO service you are interested in.";
  }
  if (values.message.trim().length < 15) {
    errors.message =
      "Please provide at least 15 characters describing your inquiry.";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoValidated, setDemoValidated] = useState(false);

  function updateField<K extends keyof ContactValues>(
    field: K,
    value: ContactValues[K]
  ) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (hasAttemptedSubmit) {
      setErrors(validateContact(nextValues));
    }
    if (demoValidated) {
      setDemoValidated(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    const validationErrors = validateContact(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setDemoValidated(false);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setDemoValidated(true);
    }, 350);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setHasAttemptedSubmit(false);
    setDemoValidated(false);
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
      {hasAttemptedSubmit && errorCount > 0 && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>
            Please review and correct the {errorCount} highlighted{" "}
            {errorCount === 1 ? "field" : "fields"} below before continuing.
          </span>
        </div>
      )}

      {demoValidated && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-md border border-blue-200 bg-blue-50 p-4 text-sm text-[var(--color-navy)]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
            <div>
              <p className="font-semibold">
                Validation Passed (Stage B Frontend Demonstration)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Your contact details passed client-side validation. Backend API
                submission and email delivery are not yet connected in Stage B,
                so this inquiry has not been transmitted or stored.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 text-xs font-semibold text-[var(--color-primary)] underline hover:text-[var(--color-primary-hover)]"
              >
                Reset form
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "contact-full-name-error" : undefined
            }
            placeholder="Your full name"
            className={getFieldClassName(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p
              id="contact-full-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="businessEmail"
            type="email"
            required
            value={values.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? "contact-email-error" : undefined
            }
            placeholder="name@company.com"
            className={getFieldClassName(Boolean(errors.businessEmail))}
          />
          {errors.businessEmail && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.businessEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-business-name"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-business-name"
            name="businessName"
            type="text"
            required
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={
              errors.businessName ? "contact-business-name-error" : undefined
            }
            placeholder="Company or organization"
            className={getFieldClassName(Boolean(errors.businessName))}
          />
          {errors.businessName && (
            <p
              id="contact-business-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.businessName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-website-url"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Website URL{" "}
            <span className="font-normal text-[var(--color-text-secondary)] normal-case">
              (optional)
            </span>
          </label>
          <input
            id="contact-website-url"
            name="websiteUrl"
            type="url"
            value={values.websiteUrl}
            onChange={(e) => updateField("websiteUrl", e.target.value)}
            aria-invalid={Boolean(errors.websiteUrl)}
            aria-describedby={
              errors.websiteUrl ? "contact-website-url-error" : undefined
            }
            placeholder="https://example.com"
            className={getFieldClassName(Boolean(errors.websiteUrl))}
          />
          {errors.websiteUrl && (
            <p
              id="contact-website-url-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.websiteUrl}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-country"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Country <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-country"
            name="country"
            required
            value={values.country}
            onChange={(e) => updateField("country", e.target.value)}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={
              errors.country ? "contact-country-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.country))}
          >
            <option value="" disabled>
              Select country
            </option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other International Market</option>
          </select>
          {errors.country && (
            <p
              id="contact-country-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.country}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Service Interested In <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => updateField("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? "contact-service-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.service))}
          >
            <option value="" disabled>
              Select SEO service
            </option>
            <option value="Technical SEO">Technical SEO</option>
            <option value="On-Page SEO">On-Page SEO</option>
            <option value="Local SEO">Local SEO</option>
            <option value="E-commerce SEO">E-commerce SEO</option>
            <option value="Keyword Research">Keyword Research</option>
            <option value="Content SEO">Content SEO</option>
            <option value="SEO Audit & Consulting">
              SEO Audit &amp; Consulting
            </option>
          </select>
          {errors.service && (
            <p
              id="contact-service-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder="Tell us about your website, current challenges, or search visibility goals..."
          className={getFieldClassName(Boolean(errors.message))}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{isSubmitting ? "Validating..." : "Send Message"}</span>
        </button>
      </div>
    </form>
  );
}
