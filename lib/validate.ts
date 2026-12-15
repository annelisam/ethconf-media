export type MediaType = "" | "traditional" | "new";

export type ApplicationInput = {
  mediaType: MediaType;
  primaryApplicant: boolean;
  outletName: string;
  website: string;
  email: string;
  firstName: string;
  lastName: string;
  title: string;
  city: string;
  xHandle: string;
  linkedin: string;
  coverageLinks: string;
  plan: string;
  reach: string;
  previous: string;
  equipment: string;
  consent: boolean;
};

export type FieldErrors = Partial<Record<keyof ApplicationInput, string>>;

export const emptyApplication: ApplicationInput = {
  mediaType: "",
  primaryApplicant: false,
  outletName: "",
  website: "",
  email: "",
  firstName: "",
  lastName: "",
  title: "",
  city: "",
  xHandle: "",
  linkedin: "",
  coverageLinks: "",
  plan: "",
  reach: "",
  previous: "",
  equipment: "",
  consent: false,
};

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function coverageLinkLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function validateApplication(input: ApplicationInput): FieldErrors {
  const errors: FieldErrors = {};

  if (input.mediaType !== "traditional" && input.mediaType !== "new") {
    errors.mediaType = "Select Traditional Media or New Media.";
  }

  if (!input.primaryApplicant) {
    errors.primaryApplicant = "Confirm that you are the primary applicant.";
  }

  if (input.website.trim() && !isHttpUrl(input.website.trim())) {
    errors.website = "Enter a full website URL, or leave this blank.";
  }

  if (input.email.trim() && !isEmail(input.email.trim())) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }

  if (input.linkedin.trim() && !isHttpUrl(input.linkedin.trim())) {
    errors.linkedin = "Enter a full LinkedIn URL, or leave this blank.";
  }

  const links = coverageLinkLines(input.coverageLinks);
  if (links.length === 0) {
    errors.coverageLinks =
      "Recent coverage links are required. Add 3 to 5 URLs, one per line.";
  } else if (links.some((link) => !isHttpUrl(link))) {
    errors.coverageLinks =
      "Each link should be a full URL starting with https://, one per line.";
  } else if (links.length < 3 || links.length > 5) {
    errors.coverageLinks = "Add 3 to 5 coverage links, one URL per line.";
  }

  if (!input.plan.trim()) {
    errors.plan = "Describe what you plan to cover at the event.";
  }

  if (!input.consent) {
    errors.consent =
      "Confirm that you agree to the code of conduct, Terms of Service, and Privacy Policy.";
  }

  return errors;
}

export const FIELD_ORDER: (keyof ApplicationInput)[] = [
  "mediaType",
  "outletName",
  "website",
  "primaryApplicant",
  "email",
  "firstName",
  "lastName",
  "title",
  "city",
  "xHandle",
  "linkedin",
  "coverageLinks",
  "plan",
  "reach",
  "previous",
  "equipment",
  "consent",
];
