export type MediaType = "" | "traditional" | "new";

export type ApplicationInput = {
  mediaType: MediaType;
  outletName: string;
  website: string;
  outletType: string;
  email: string;
  firstName: string;
  lastName: string;
  title: string;
  city: string;
  xHandle: string;
  linkedin: string;
  primaryApplicant: boolean;
  coverageLinks: string;
  coverageFormats: string[];
  plan: string;
  mainPlatform: string;
  reach: string;
  previous: string;
  equipment: string;
  editorial: boolean;
  consent: boolean;
};

export type FieldErrors = Partial<Record<keyof ApplicationInput, string>>;

export const emptyApplication: ApplicationInput = {
  mediaType: "",
  outletName: "",
  website: "",
  outletType: "",
  email: "",
  firstName: "",
  lastName: "",
  title: "",
  city: "",
  xHandle: "",
  linkedin: "",
  primaryApplicant: false,
  coverageLinks: "",
  coverageFormats: [],
  plan: "",
  mainPlatform: "",
  reach: "",
  previous: "",
  equipment: "",
  editorial: false,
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

function requiredText(value: string, message: string, errors: FieldErrors, key: keyof ApplicationInput) {
  if (!value.trim()) errors[key] = message;
}

export function validateApplication(input: ApplicationInput): FieldErrors {
  const errors: FieldErrors = {};

  if (input.mediaType !== "traditional" && input.mediaType !== "new") {
    errors.mediaType = "Select Traditional Media or New Media.";
  }

  requiredText(input.outletName, "Enter your outlet name.", errors, "outletName");

  if (!input.website.trim()) {
    errors.website = "Enter your outlet's website.";
  } else if (!isHttpUrl(input.website.trim())) {
    errors.website = "Enter a full website URL starting with https://.";
  }

  if (!input.outletType) {
    errors.outletType = "Select an outlet type.";
  }

  if (!input.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!isEmail(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  requiredText(input.firstName, "Enter your first name.", errors, "firstName");
  requiredText(input.lastName, "Enter your last name.", errors, "lastName");
  requiredText(input.title, "Enter your title or role.", errors, "title");
  requiredText(input.city, "Enter your current city.", errors, "city");

  if (!input.linkedin.trim()) {
    errors.linkedin = "Enter your LinkedIn URL.";
  } else if (!isHttpUrl(input.linkedin.trim())) {
    errors.linkedin = "Enter a full LinkedIn URL starting with https://.";
  }

  if (!input.primaryApplicant) {
    errors.primaryApplicant = "Confirm that you are the primary journalist or creator for your outlet.";
  }

  const links = coverageLinkLines(input.coverageLinks);
  if (links.length === 0) {
    errors.coverageLinks = "Recent coverage links are required. Add 3 to 5 URLs, one per line.";
  } else if (links.some((link) => !isHttpUrl(link))) {
    errors.coverageLinks = "Each link should be a full URL starting with https://, one per line.";
  } else if (links.length < 3 || links.length > 5) {
    errors.coverageLinks = "Add 3 to 5 coverage links, one URL per line.";
  }

  if (input.coverageFormats.length === 0) {
    errors.coverageFormats = "Select at least one coverage format.";
  }

  if (!input.plan.trim()) {
    errors.plan = "Describe what you plan to cover at ETHConf.";
  }

  if (!input.mainPlatform) {
    errors.mainPlatform = "Select your main platform.";
  }

  requiredText(input.reach, "Enter your audience reach.", errors, "reach");

  if (!input.editorial) {
    errors.editorial = "Confirm that you are applying to cover ETHConf with editorial content.";
  }

  if (!input.consent) {
    errors.consent = "Confirm that you agree to the code of conduct, Terms of Service, and Privacy Policy.";
  }

  return errors;
}

export const STEP_FIELDS: (keyof ApplicationInput)[][] = [
  ["mediaType", "outletName", "website", "outletType"],
  ["firstName", "lastName", "email", "title", "city", "linkedin", "primaryApplicant"],
  ["coverageLinks", "coverageFormats", "mainPlatform", "reach", "plan", "editorial", "consent"],
];

export function validateStep(step: number, input: ApplicationInput): FieldErrors {
  const all = validateApplication(input);
  const errors: FieldErrors = {};
  for (const key of STEP_FIELDS[step] ?? []) {
    if (all[key]) errors[key] = all[key];
  }
  return errors;
}

export function firstInvalidStep(input: ApplicationInput): number | null {
  const all = validateApplication(input);
  for (let step = 0; step < STEP_FIELDS.length; step += 1) {
    if (STEP_FIELDS[step].some((key) => all[key])) return step;
  }
  return null;
}

export const FIELD_ORDER: (keyof ApplicationInput)[] = [
  "mediaType",
  "outletName",
  "website",
  "outletType",
  "email",
  "firstName",
  "lastName",
  "title",
  "city",
  "xHandle",
  "linkedin",
  "primaryApplicant",
  "coverageLinks",
  "coverageFormats",
  "plan",
  "mainPlatform",
  "reach",
  "previous",
  "equipment",
  "editorial",
  "consent",
];
