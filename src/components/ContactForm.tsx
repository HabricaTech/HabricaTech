"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  budgetOptions,
  serviceOptions,
  validateContactPayload,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
  message: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";

  const matchedService =
    serviceOptions.find(
      (opt) =>
        opt.toLowerCase() === initialServiceParam.toLowerCase() ||
        opt.toLowerCase().includes(initialServiceParam.toLowerCase())
    ) ?? "";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(matchedService);
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      name,
      company,
      email,
      phone,
      service,
      description,
      budget,
      website,
    };

    const clientCheck = validateContactPayload(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors as ContactFieldErrors);
        }
        setServerError(
          data.message || "Something went wrong while submitting your inquiry."
        );
        return;
      }

      setSuccess({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        message: data.message,
      });

      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setService("");
      setBudget("");
      setDescription("");
    } catch {
      setServerError(
        "Network error while reaching the server. Please check your connection or email hello@habricatech.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#EF6905] bg-white p-8 dark:bg-black"
      >
        <CheckCircle2 className="h-7 w-7 text-[#B84E00] dark:text-[#EF6905]" />
        <h2 className="mt-4 font-display text-2xl font-semibold text-neutral-950 dark:text-white">
          Inquiry Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {success.message}
        </p>

        <div className="mt-5 rounded-lg border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
          <div>
            Reference ID:{" "}
            <strong className="text-neutral-950 dark:text-white">
              {success.referenceId}
            </strong>
          </div>
          <div className="mt-1 text-neutral-500">
            Recorded at: {new Date(success.receivedAt).toLocaleString()}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="mt-6 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-950 hover:border-[#EF6905] dark:border-neutral-800 dark:text-white"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const inputBase =
    "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black sm:p-8"
    >
      <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
        Project Inquiry
      </h2>
      <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
        Share your requirements and our team will respond within one business
        day.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Name <span className="text-[#B84E00] dark:text-[#EF6905]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${
              errors.name
                ? "border-rose-500"
                : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Company name <span className="text-[#B84E00] dark:text-[#EF6905]">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or organization"
            aria-invalid={Boolean(errors.company)}
            className={`${inputBase} ${
              errors.company
                ? "border-rose-500"
                : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
            }`}
          />
          {errors.company && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Email address <span className="text-[#B84E00] dark:text-[#EF6905]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${
              errors.email
                ? "border-rose-500"
                : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Phone number{" "}
            <span className="font-normal text-neutral-400">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${
              errors.phone
                ? "border-rose-500"
                : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Service required <span className="text-[#B84E00] dark:text-[#EF6905]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className={`${inputBase} ${
              errors.service
                ? "border-rose-500"
                : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
            }`}
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="block text-sm font-medium text-neutral-950 dark:text-white"
          >
            Budget range{" "}
            <span className="font-normal text-neutral-400">(optional)</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={`${inputBase} border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]`}
          >
            <option value="">Select estimated budget...</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-description"
          className="block text-sm font-medium text-neutral-950 dark:text-white"
        >
          Project description <span className="text-[#B84E00] dark:text-[#EF6905]">*</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline what you are looking to build and your target timeline..."
          aria-invalid={Boolean(errors.description)}
          className={`${inputBase} ${
            errors.description
              ? "border-rose-500"
              : "border-neutral-200 focus:border-[#EF6905] dark:border-neutral-800 dark:focus:border-[#EF6905]"
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.description}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5 dark:border-neutral-800">
        <span className="text-xs text-neutral-500">
          Stored securely on our server upon submission.
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#EF6905] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#d45b02] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
