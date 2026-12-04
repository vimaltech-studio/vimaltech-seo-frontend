"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  getFieldClassName,
  isValidEmail,
  isValidWebsiteUrl,
} from "@/lib/form-validation";

interface AuditValues {
  fullName: string;
  businessEmail: string;
  websiteUrl: string;
  businessName: string;
  targetCountry: string;
  seoRequirements: string;
  additionalMessage: string;
}

type AuditErrors = Partial<Record<keyof AuditValues, string>>;

const initialValues: AuditValues = {
  fullName: "",
  businessEmail: "",
  websiteUrl: "",
  businessName: "",
  targetCountry: "",
  seoRequirements: "",
  additionalMessage: "",
};

function validateAudit(values: AuditValues): AuditErrors {
  const errors: AuditErrors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.businessEmail.trim()) {
    errors.businessEmail = "Please enter your business email address.";
  } else if (!isValidEmail(values.businessEmail)) {
    errors.businessEmail = "Please enter a valid email address.";
  }
  if (!values.websiteUrl.trim()) {
    errors.websiteUrl = "Please enter the website URL you want reviewed.";
  } else if (!isValidWebsiteUrl(values.websiteUrl)) {
    errors.websiteUrl =
      "Please enter a valid URL starting with http:// or https://.";
  }
  if (!values.businessName.trim()) {
    errors.businessName = "Please enter your business name.";
  }
  if (!values.targetCountry) {
    errors.targetCountry = "Please select your primary target country.";
  }
  if (!values.seoRequirements) {
    errors.seoRequirements = "Please select your primary SEO requirement.";
  }
  return errors;
}

export function FreeSeoAuditForm() {
  const [values, setValues] = useState<AuditValues>(initialValues);
  const [errors, setErrors] = useState<AuditErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoValidated, setDemoValidated] = useState(false);

  function updateField<K extends keyof AuditValues>(
    field: K,
    value: AuditValues[K]
  ) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (hasAttemptedSubmit) {
      setErrors(validateAudit(nextValues));
    }
    if (demoValidated) {
      setDemoValidated(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    const validationErrors = validateAudit(values);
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
            Please correct the {errorCount} highlighted{" "}
            {errorCount === 1 ? "field" : "fields"} below to validate your audit
            request.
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
                Your preliminary audit request passed client-side validation.
                Backend processing and database storage are not yet connected in
                Stage B, so no audit request has been submitted or queued.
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
            htmlFor="audit-full-name"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="audit-full-name"
            name="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "audit-full-name-error" : undefined
            }
            placeholder="Your full name"
            className={getFieldClassName(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p
              id="audit-full-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="audit-email"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="audit-email"
            name="businessEmail"
            type="email"
            required
            value={values.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? "audit-email-error" : undefined
            }
            placeholder="name@company.com"
            className={getFieldClassName(Boolean(errors.businessEmail))}
          />
          {errors.businessEmail && (
            <p
              id="audit-email-error"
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
            htmlFor="audit-website-url"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Website URL <span className="text-red-600">*</span>
          </label>
          <input
            id="audit-website-url"
            name="websiteUrl"
            type="url"
            required
            value={values.websiteUrl}
            onChange={(e) => updateField("websiteUrl", e.target.value)}
            aria-invalid={Boolean(errors.websiteUrl)}
            aria-describedby={
              errors.websiteUrl ? "audit-website-url-error" : undefined
            }
            placeholder="https://yourwebsite.com"
            className={getFieldClassName(Boolean(errors.websiteUrl))}
          />
          {errors.websiteUrl && (
            <p
              id="audit-website-url-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.websiteUrl}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="audit-business-name"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Name <span className="text-red-600">*</span>
          </label>
          <input
            id="audit-business-name"
            name="businessName"
            type="text"
            required
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={
              errors.businessName ? "audit-business-name-error" : undefined
            }
            placeholder="Company name"
            className={getFieldClassName(Boolean(errors.businessName))}
          />
          {errors.businessName && (
            <p
              id="audit-business-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.businessName}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="audit-target-country"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Target Country <span className="text-red-600">*</span>
          </label>
          <select
            id="audit-target-country"
            name="targetCountry"
            required
            value={values.targetCountry}
            onChange={(e) => updateField("targetCountry", e.target.value)}
            aria-invalid={Boolean(errors.targetCountry)}
            aria-describedby={
              errors.targetCountry ? "audit-target-country-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.targetCountry))}
          >
            <option value="" disabled>
              Select primary target country
            </option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="International">Multiple / International</option>
          </select>
          {errors.targetCountry && (
            <p
              id="audit-target-country-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.targetCountry}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="audit-requirements"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            SEO Requirements <span className="text-red-600">*</span>
          </label>
          <select
            id="audit-requirements"
            name="seoRequirements"
            required
            value={values.seoRequirements}
            onChange={(e) => updateField("seoRequirements", e.target.value)}
            aria-invalid={Boolean(errors.seoRequirements)}
            aria-describedby={
              errors.seoRequirements ? "audit-requirements-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.seoRequirements))}
          >
            <option value="" disabled>
              Primary focus area
            </option>
            <option value="Technical SEO Review">Technical SEO Review</option>
            <option value="On-Page Optimization">On-Page Optimization</option>
            <option value="Local SEO Visibility">Local SEO Visibility</option>
            <option value="E-commerce Store SEO">E-commerce Store SEO</option>
            <option value="Full Website SEO Audit">
              Full Website SEO Audit
            </option>
          </select>
          {errors.seoRequirements && (
            <p
              id="audit-requirements-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.seoRequirements}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="audit-message"
          className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
        >
          Additional Message{" "}
          <span className="font-normal text-[var(--color-text-secondary)] normal-case">
            (optional)
          </span>
        </label>
        <textarea
          id="audit-message"
          name="additionalMessage"
          rows={4}
          value={values.additionalMessage}
          onChange={(e) => updateField("additionalMessage", e.target.value)}
          placeholder="Mention any specific pages, platform details (e.g., Next.js, WordPress, Shopify), or recent indexing concerns..."
          className={getFieldClassName(false)}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {isSubmitting
              ? "Validating..."
              : "Request Preliminary SEO Audit"}
          </span>
        </button>
      </div>
    </form>
  );
}
