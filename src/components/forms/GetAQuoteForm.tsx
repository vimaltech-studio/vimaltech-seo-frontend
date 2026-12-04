"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  getFieldClassName,
  isValidEmail,
  isValidWebsiteUrl,
} from "@/lib/form-validation";
import { cn } from "@/lib/cn";

const serviceOptions = [
  "Technical SEO",
  "On-Page SEO",
  "Local SEO",
  "E-commerce SEO",
  "Keyword Research",
  "Content SEO",
  "Comprehensive SEO Audit & Consulting",
];

interface QuoteValues {
  businessInfo: string;
  businessEmail: string;
  websiteUrl: string;
  targetMarket: string;
  requiredServices: string[];
  projectRequirements: string;
  additionalInformation: string;
}

type QuoteErrors = Partial<Record<keyof QuoteValues, string>>;

const initialValues: QuoteValues = {
  businessInfo: "",
  businessEmail: "",
  websiteUrl: "",
  targetMarket: "",
  requiredServices: [],
  projectRequirements: "",
  additionalInformation: "",
};

function validateQuote(values: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!values.businessInfo.trim()) {
    errors.businessInfo = "Please enter your name and business name.";
  }
  if (!values.businessEmail.trim()) {
    errors.businessEmail = "Please enter your business email address.";
  } else if (!isValidEmail(values.businessEmail)) {
    errors.businessEmail = "Please enter a valid email address.";
  }
  if (!values.websiteUrl.trim()) {
    errors.websiteUrl = "Please enter your website URL.";
  } else if (!isValidWebsiteUrl(values.websiteUrl)) {
    errors.websiteUrl =
      "Please enter a valid URL starting with http:// or https://.";
  }
  if (!values.targetMarket) {
    errors.targetMarket = "Please select your target market.";
  }
  if (values.requiredServices.length === 0) {
    errors.requiredServices = "Please select at least one SEO service.";
  }
  if (values.projectRequirements.trim().length < 15) {
    errors.projectRequirements =
      "Please provide at least 15 characters describing your project requirements.";
  }
  return errors;
}

export function GetAQuoteForm() {
  const [values, setValues] = useState<QuoteValues>(initialValues);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoValidated, setDemoValidated] = useState(false);

  function updateField<K extends keyof QuoteValues>(
    field: K,
    value: QuoteValues[K]
  ) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (hasAttemptedSubmit) {
      setErrors(validateQuote(nextValues));
    }
    if (demoValidated) {
      setDemoValidated(false);
    }
  }

  function toggleService(service: string) {
    const exists = values.requiredServices.includes(service);
    const nextServices = exists
      ? values.requiredServices.filter((s) => s !== service)
      : [...values.requiredServices, service];
    updateField("requiredServices", nextServices);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    const validationErrors = validateQuote(values);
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
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
      {hasAttemptedSubmit && errorCount > 0 && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>
            Please correct the {errorCount} highlighted{" "}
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
                Your quote request passed client-side validation. Backend API
                integration is not yet connected in Stage B, so this request has
                not been transmitted or stored.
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
            htmlFor="quote-business-info"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Name &amp; Contact Person{" "}
            <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-business-info"
            name="businessInfo"
            type="text"
            required
            value={values.businessInfo}
            onChange={(e) => updateField("businessInfo", e.target.value)}
            aria-invalid={Boolean(errors.businessInfo)}
            aria-describedby={
              errors.businessInfo ? "quote-business-info-error" : undefined
            }
            placeholder="Your name / Company name"
            className={getFieldClassName(Boolean(errors.businessInfo))}
          />
          {errors.businessInfo && (
            <p
              id="quote-business-info-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.businessInfo}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-email"
            name="businessEmail"
            type="email"
            required
            value={values.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? "quote-email-error" : undefined
            }
            placeholder="name@company.com"
            className={getFieldClassName(Boolean(errors.businessEmail))}
          />
          {errors.businessEmail && (
            <p
              id="quote-email-error"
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
            htmlFor="quote-website-url"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Website URL <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-website-url"
            name="websiteUrl"
            type="url"
            required
            value={values.websiteUrl}
            onChange={(e) => updateField("websiteUrl", e.target.value)}
            aria-invalid={Boolean(errors.websiteUrl)}
            aria-describedby={
              errors.websiteUrl ? "quote-website-url-error" : undefined
            }
            placeholder="https://example.com"
            className={getFieldClassName(Boolean(errors.websiteUrl))}
          />
          {errors.websiteUrl && (
            <p
              id="quote-website-url-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.websiteUrl}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-target-market"
            className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
          >
            Target Market <span className="text-red-600">*</span>
          </label>
          <select
            id="quote-target-market"
            name="targetMarket"
            required
            value={values.targetMarket}
            onChange={(e) => updateField("targetMarket", e.target.value)}
            aria-invalid={Boolean(errors.targetMarket)}
            aria-describedby={
              errors.targetMarket ? "quote-target-market-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.targetMarket))}
          >
            <option value="" disabled>
              Select target market
            </option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="International">
              Multiple / International Markets
            </option>
          </select>
          {errors.targetMarket && (
            <p
              id="quote-target-market-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.targetMarket}
            </p>
          )}
        </div>
      </div>

      <fieldset aria-describedby={errors.requiredServices ? "quote-services-error" : undefined}>
        <legend className="block text-xs font-semibold text-[var(--color-text-main)] uppercase">
          Required SEO Services <span className="text-red-600">*</span>
        </legend>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {serviceOptions.map((option) => {
            const checked = values.requiredServices.includes(option);
            return (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm transition-colors",
                  checked
                    ? "border-[var(--color-primary)] bg-blue-50/70 text-[var(--color-navy)]"
                    : errors.requiredServices
                      ? "border-red-300 bg-white text-[var(--color-text-main)]"
                      : "border-[var(--color-border)] bg-[var(--color-bg-light)] text-[var(--color-text-main)] hover:border-slate-300"
                )}
              >
                <input
                  type="checkbox"
                  name="requiredServices"
                  value={option}
                  checked={checked}
                  onChange={() => toggleService(option)}
                  className="h-4 w-4 rounded border-slate-300 text-[var(--color-primary)]"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        {errors.requiredServices && (
          <p
            id="quote-services-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {errors.requiredServices}
          </p>
        )}
      </fieldset>

      <div>
        <label
          htmlFor="quote-requirements"
          className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
        >
          Project Requirements <span className="text-red-600">*</span>
        </label>
        <textarea
          id="quote-requirements"
          name="projectRequirements"
          rows={4}
          required
          value={values.projectRequirements}
          onChange={(e) => updateField("projectRequirements", e.target.value)}
          aria-invalid={Boolean(errors.projectRequirements)}
          aria-describedby={
            errors.projectRequirements ? "quote-requirements-error" : undefined
          }
          placeholder="Describe your website platform, key pages, or specific deliverables you need..."
          className={getFieldClassName(Boolean(errors.projectRequirements))}
        />
        {errors.projectRequirements && (
          <p
            id="quote-requirements-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {errors.projectRequirements}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="quote-additional-info"
          className="block text-xs font-semibold text-[var(--color-text-main)] uppercase"
        >
          Additional Information{" "}
          <span className="font-normal text-[var(--color-text-secondary)] normal-case">
            (optional)
          </span>
        </label>
        <textarea
          id="quote-additional-info"
          name="additionalInformation"
          rows={3}
          value={values.additionalInformation}
          onChange={(e) => updateField("additionalInformation", e.target.value)}
          placeholder="Timeline expectations or any additional context..."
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
            {isSubmitting ? "Validating..." : "Submit Quote Request"}
          </span>
        </button>
      </div>
    </form>
  );
}
