import { services } from "@/data/services";

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone?: string;
  service: string;
  description: string;
  budget?: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export const serviceOptions = [
  ...services.map((s) => s.title),
  "General Consultation / Not Sure Yet",
];

export const budgetOptions = [
  "Not decided yet",
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  raw: Partial<Record<keyof ContactPayload, unknown>>
): {
  valid: boolean;
  errors: ContactFieldErrors;
  data?: ContactPayload;
} {
  const errors: ContactFieldErrors = {};

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  const service = typeof raw.service === "string" ? raw.service.trim() : "";
  const description =
    typeof raw.description === "string" ? raw.description.trim() : "";
  const budget = typeof raw.budget === "string" ? raw.budget.trim() : "";

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (company.length < 2 || company.length > 120) {
    errors.company = "Please enter your company or organization name.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid business email address.";
  }

  if (phone && (phone.length < 7 || phone.length > 30)) {
    errors.phone = "Please enter a valid phone number or leave this blank.";
  }

  if (!service) {
    errors.service = "Please select the service you are looking for.";
  }

  if (description.length < 20 || description.length > 4000) {
    errors.description =
      "Please share at least 20 characters describing your project or goals.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      company,
      email,
      ...(phone ? { phone } : {}),
      service,
      description,
      ...(budget ? { budget } : {}),
    },
  };
}
