"use client";

import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import {
  cities,
  coverageFormats,
  mainPlatforms,
  MEDIA_KIT_URL,
  outletTypes,
  PRESS_EMAIL,
  rules,
} from "@/lib/content";
import {
  emptyApplication,
  FIELD_ORDER,
  validateApplication,
  type ApplicationInput,
  type FieldErrors,
} from "@/lib/validate";

function stopLabelToggle(event: MouseEvent<HTMLAnchorElement>) {
  event.stopPropagation();
}

function Req() {
  return (
    <>
      <span className="req" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> required</span>
    </>
  );
}

export function ApplyForm() {
  const [values, setValues] = useState<ApplicationInput>(emptyApplication);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  function update<K extends keyof ApplicationInput>(key: K, value: ApplicationInput[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function toggleFormat(format: string) {
    const next = values.coverageFormats.includes(format)
      ? values.coverageFormats.filter((item) => item !== format)
      : [...values.coverageFormats, format];
    update("coverageFormats", next);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateApplication(values);
    setErrors(nextErrors);
    const first = FIELD_ORDER.find((key) => nextErrors[key]);
    if (first) {
      const field = document.getElementById(`field-${first}`);
      const focusable = field?.querySelector<HTMLElement>("input, textarea, select, button");
      focusable?.focus();
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSubmitted(true);
    requestAnimationFrame(() => successRef.current?.focus());
  }

  if (submitted) {
    return (
      <div className="form-card success" role="status">
        <h2 ref={successRef} tabIndex={-1}>
          Thanks, your application is in
        </h2>
        <p>
          We&apos;ve received your media accreditation application for ETHConf. Review typically takes 2 to 4
          weeks, and we&apos;ll email you with a decision.
        </p>
        <p>
          Questions in the meantime? Email <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.
        </p>
        <p>
          <a href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
            ETHConf Media Kit
          </a>
        </p>
        <p className="preview-note">Preview build: nothing was submitted.</p>
      </div>
    );
  }

  const errorKeys = FIELD_ORDER.filter((key) => errors[key]);

  return (
    <div className="form-card">
      <div className="callout-rose">
        <h2>Before we start</h2>
        <p>
          Media accreditation is granted to outlets. The primary journalist or creator from the outlet should
          submit the application. Once accredited, you&apos;ll be able to share ticket codes with your
          colleagues covering the event.
        </p>
      </div>

      <div className="guidelines-card">
        <h2>Accreditation guidelines</h2>
        <ul>
          {rules.map((rule) => (
            <li key={rule.title}>
              <strong>{rule.title}</strong> {rule.body}
            </li>
          ))}
        </ul>
        <p>
          <strong>What to have ready:</strong> Links to 3 to 5 pieces you&apos;ve published in the last 12
          months, your outlet&apos;s website, and your LinkedIn profile.
        </p>
        <p>Review typically takes 2 to 4 weeks. You will be notified by email with a decision.</p>
        <p>
          Need event facts, logos or photos? See the{" "}
          <a href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
            ETHConf Media Kit
          </a>
          .
        </p>
      </div>

      <form ref={formRef} onSubmit={onSubmit} noValidate>
        {errorKeys.length > 0 ? (
          <div className="form-error-summary" role="alert">
            <p>The application needs a few details before it can be completed.</p>
            <ul>
              {errorKeys.map((key) => (
                <li key={key}>
                  <a href={`#field-${key}`}>{errors[key]}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <fieldset
          className={errors.mediaType ? "form-section choice-set has-error" : "form-section choice-set"}
          id="field-mediaType"
        >
          <legend>
            How are you covering ETHConf?
            <Req />
          </legend>
          <p className="help" id="media-help">
            Pick the option that best describes your work.
          </p>
          <div className="choices">
            <label className={values.mediaType === "traditional" ? "choice is-selected" : "choice"}>
              <input
                type="radio"
                name="mediaType"
                value="traditional"
                checked={values.mediaType === "traditional"}
                onChange={() => update("mediaType", "traditional")}
                aria-describedby="media-help"
                required
              />
              <span>
                <strong>Traditional Media</strong>
                Staff or freelance journalist covering for an established outlet (newspaper, magazine, wire,
                TV, radio).
              </span>
            </label>
            <label className={values.mediaType === "new" ? "choice is-selected" : "choice"}>
              <input
                type="radio"
                name="mediaType"
                value="new"
                checked={values.mediaType === "new"}
                onChange={() => update("mediaType", "new")}
              />
              <span>
                <strong>New Media</strong>
                Independent creator, podcaster, video host, or newsletter writer covering the Ethereum
                ecosystem.
              </span>
            </label>
          </div>
          {errors.mediaType ? <p className="field-error">{errors.mediaType}</p> : null}
        </fieldset>

        <fieldset className="form-section">
          <legend>Outlet details</legend>
          <p className="help">
            Accreditation is granted at the outlet level. Once your outlet is accredited, you can share ticket
            codes with colleagues covering the event.
          </p>
          <div className="fields">
            <div className={errors.outletName ? "field has-error" : "field"} id="field-outletName">
              <label htmlFor="outletName">
                Outlet name
                <Req />
              </label>
              <input
                id="outletName"
                name="outletName"
                value={values.outletName}
                placeholder="Your outlet name"
                autoComplete="organization"
                required
                aria-invalid={errors.outletName ? true : undefined}
                onChange={(event) => update("outletName", event.target.value)}
              />
              {errors.outletName ? <p className="field-error">{errors.outletName}</p> : null}
            </div>
            <div className={errors.website ? "field has-error" : "field"} id="field-website">
              <label htmlFor="website">
                Website
                <Req />
              </label>
              <input
                id="website"
                name="website"
                inputMode="url"
                value={values.website}
                placeholder="https://your-outlet.com"
                autoComplete="url"
                required
                aria-invalid={errors.website ? true : undefined}
                aria-describedby={errors.website ? "website-help website-error" : "website-help"}
                onChange={(event) => update("website", event.target.value)}
              />
              <p className="help" id="website-help">
                Your outlet&apos;s site, channel or main profile page.
              </p>
              {errors.website ? (
                <p className="field-error" id="website-error">
                  {errors.website}
                </p>
              ) : null}
            </div>
            <div className={errors.outletType ? "field has-error" : "field"} id="field-outletType">
              <label htmlFor="outletType">
                Outlet type
                <Req />
              </label>
              <select
                id="outletType"
                name="outletType"
                value={values.outletType}
                required
                aria-invalid={errors.outletType ? true : undefined}
                onChange={(event) => update("outletType", event.target.value)}
              >
                <option value="">Select an outlet type</option>
                {outletTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.outletType ? <p className="field-error">{errors.outletType}</p> : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Applicant information</legend>
          <div className="fields">
            <div className={errors.email ? "field has-error" : "field"} id="field-email">
              <label htmlFor="email">
                Email
                <Req />
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                aria-invalid={errors.email ? true : undefined}
                onChange={(event) => update("email", event.target.value)}
              />
              {errors.email ? <p className="field-error">{errors.email}</p> : null}
            </div>
            <div className="fields two">
              <div className={errors.firstName ? "field has-error" : "field"} id="field-firstName">
                <label htmlFor="firstName">
                  First name
                  <Req />
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  value={values.firstName}
                  aria-invalid={errors.firstName ? true : undefined}
                  onChange={(event) => update("firstName", event.target.value)}
                />
                {errors.firstName ? <p className="field-error">{errors.firstName}</p> : null}
              </div>
              <div className={errors.lastName ? "field has-error" : "field"} id="field-lastName">
                <label htmlFor="lastName">
                  Last name
                  <Req />
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  value={values.lastName}
                  aria-invalid={errors.lastName ? true : undefined}
                  onChange={(event) => update("lastName", event.target.value)}
                />
                {errors.lastName ? <p className="field-error">{errors.lastName}</p> : null}
              </div>
            </div>
            <div className={errors.title ? "field has-error" : "field"} id="field-title">
              <label htmlFor="title">
                Title / role
                <Req />
              </label>
              <input
                id="title"
                name="title"
                autoComplete="organization-title"
                placeholder="Senior Reporter, Host, Editor, etc."
                required
                value={values.title}
                aria-invalid={errors.title ? true : undefined}
                onChange={(event) => update("title", event.target.value)}
              />
              {errors.title ? <p className="field-error">{errors.title}</p> : null}
            </div>
            <div className={errors.city ? "field has-error" : "field"} id="field-city">
              <label htmlFor="city">
                Current city
                <Req />
              </label>
              <input
                id="city"
                name="city"
                list="cities"
                placeholder="Search for a city..."
                autoComplete="address-level2"
                required
                value={values.city}
                aria-invalid={errors.city ? true : undefined}
                onChange={(event) => update("city", event.target.value)}
              />
              <datalist id="cities">
                {cities.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
              {errors.city ? <p className="field-error">{errors.city}</p> : null}
            </div>
            <div className="field" id="field-xHandle">
              <label htmlFor="xHandle">X (Twitter)</label>
              <div className="prefix-field">
                <span aria-hidden="true">@</span>
                <input
                  id="xHandle"
                  name="xHandle"
                  placeholder="handle"
                  autoComplete="off"
                  value={values.xHandle}
                  onChange={(event) => update("xHandle", event.target.value.replace(/^@+/, ""))}
                />
              </div>
            </div>
            <div className={errors.linkedin ? "field has-error" : "field"} id="field-linkedin">
              <label htmlFor="linkedin">
                LinkedIn
                <Req />
              </label>
              <input
                id="linkedin"
                name="linkedin"
                inputMode="url"
                placeholder="https://linkedin.com/in/you"
                autoComplete="url"
                required
                value={values.linkedin}
                aria-invalid={errors.linkedin ? true : undefined}
                onChange={(event) => update("linkedin", event.target.value)}
              />
              {errors.linkedin ? <p className="field-error">{errors.linkedin}</p> : null}
            </div>
            <div className={errors.primaryApplicant ? "field has-error" : "field"} id="field-primaryApplicant">
              <label className="check">
                <input
                  type="checkbox"
                  name="primaryApplicant"
                  checked={values.primaryApplicant}
                  required
                  aria-invalid={errors.primaryApplicant ? true : undefined}
                  onChange={(event) => update("primaryApplicant", event.target.checked)}
                />
                <span>
                  I am the primary journalist or creator applying for my outlet
                  <Req />
                </span>
              </label>
              {errors.primaryApplicant ? <p className="field-error">{errors.primaryApplicant}</p> : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Coverage details</legend>
          <div className="fields">
            <div className={errors.coverageLinks ? "field has-error" : "field"} id="field-coverageLinks">
              <label htmlFor="coverageLinks">
                Recent coverage links
                <Req />
              </label>
              <textarea
                id="coverageLinks"
                name="coverageLinks"
                required
                placeholder="One URL per line"
                value={values.coverageLinks}
                aria-invalid={errors.coverageLinks ? true : undefined}
                aria-describedby={errors.coverageLinks ? "links-help links-error" : "links-help"}
                onChange={(event) => update("coverageLinks", event.target.value)}
              />
              <p className="help" id="links-help">
                Paste links to 3 to 5 pieces you&apos;ve published in the last 12 months.
              </p>
              {errors.coverageLinks ? (
                <p className="field-error" id="links-error">
                  {errors.coverageLinks}
                </p>
              ) : null}
            </div>
            <div
              className={errors.coverageFormats ? "field has-error" : "field"}
              id="field-coverageFormats"
            >
              <p className="check-label" id="formats-label">
                Coverage formats
                <Req />
              </p>
              <div className="check-grid" role="group" aria-labelledby="formats-label">
                {coverageFormats.map((format) => (
                  <label className="check" key={format}>
                    <input
                      type="checkbox"
                      name="coverageFormats"
                      value={format}
                      checked={values.coverageFormats.includes(format)}
                      onChange={() => toggleFormat(format)}
                    />
                    <span>{format}</span>
                  </label>
                ))}
              </div>
              {errors.coverageFormats ? <p className="field-error">{errors.coverageFormats}</p> : null}
            </div>
            <div className={errors.plan ? "field has-error" : "field"} id="field-plan">
              <label htmlFor="plan">
                What do you plan to cover at ETHConf?
                <Req />
              </label>
              <textarea
                id="plan"
                name="plan"
                required
                value={values.plan}
                aria-invalid={errors.plan ? true : undefined}
                aria-describedby={errors.plan ? "plan-help plan-error" : "plan-help"}
                onChange={(event) => update("plan", event.target.value)}
              />
              <p className="help" id="plan-help">
                Topics, sessions or interviews you have in mind. A few sentences is plenty.
              </p>
              {errors.plan ? (
                <p className="field-error" id="plan-error">
                  {errors.plan}
                </p>
              ) : null}
            </div>
            <div className={errors.mainPlatform ? "field has-error" : "field"} id="field-mainPlatform">
              <label htmlFor="mainPlatform">
                Main platform
                <Req />
              </label>
              <select
                id="mainPlatform"
                name="mainPlatform"
                value={values.mainPlatform}
                required
                aria-invalid={errors.mainPlatform ? true : undefined}
                onChange={(event) => update("mainPlatform", event.target.value)}
              >
                <option value="">Select a platform</option>
                {mainPlatforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
              {errors.mainPlatform ? <p className="field-error">{errors.mainPlatform}</p> : null}
            </div>
            <div className={errors.reach ? "field has-error" : "field"} id="field-reach">
              <label htmlFor="reach">
                Audience reach
                <Req />
              </label>
              <input
                id="reach"
                name="reach"
                required
                value={values.reach}
                aria-invalid={errors.reach ? true : undefined}
                aria-describedby={errors.reach ? "reach-help reach-error" : "reach-help"}
                onChange={(event) => update("reach", event.target.value)}
              />
              <p className="help" id="reach-help">
                Monthly readers, newsletter subscribers, downloads or followers on your main platform.
              </p>
              {errors.reach ? (
                <p className="field-error" id="reach-error">
                  {errors.reach}
                </p>
              ) : null}
            </div>
            <div className="field" id="field-previous">
              <label htmlFor="previous">Previous crypto or Ethereum event coverage</label>
              <textarea
                id="previous"
                name="previous"
                value={values.previous}
                aria-describedby="previous-help"
                onChange={(event) => update("previous", event.target.value)}
              />
              <p className="help" id="previous-help">
                Links to coverage of ETHConf or other crypto or fintech conferences, if any.
              </p>
            </div>
            <div className="field" id="field-equipment">
              <label htmlFor="equipment">Equipment or on-site needs</label>
              <textarea
                id="equipment"
                name="equipment"
                value={values.equipment}
                aria-describedby="equipment-help"
                onChange={(event) => update("equipment", event.target.value)}
              />
              <p className="help" id="equipment-help">
                Camera crew, podcast recording, interview space or livestream plans.
              </p>
            </div>
            <div className={errors.editorial ? "field has-error" : "field"} id="field-editorial">
              <label className="check">
                <input
                  type="checkbox"
                  name="editorial"
                  checked={values.editorial}
                  required
                  aria-invalid={errors.editorial ? true : undefined}
                  aria-describedby="editorial-help"
                  onChange={(event) => update("editorial", event.target.checked)}
                />
                <span>
                  I am applying to cover ETHConf with editorial content
                  <Req />
                </span>
              </label>
              <p className="help" id="editorial-help">
                Media accreditation is for editorial coverage.
              </p>
              {errors.editorial ? <p className="field-error">{errors.editorial}</p> : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Consent and submit</legend>
          <div className={errors.consent ? "field has-error" : "field"} id="field-consent">
            <label className="check">
              <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                required
                aria-invalid={errors.consent ? true : undefined}
                onChange={(event) => update("consent", event.target.checked)}
              />
              <span>
                By selecting this checkbox, I confirm that I have read and agree to the ETHGlobal code of
                conduct,{" "}
                <a href="https://ethglobal.com/rules" onMouseDown={stopLabelToggle}>
                  Terms of Service
                </a>
                , and the{" "}
                <a href="https://ethglobal.com/privacy" onMouseDown={stopLabelToggle}>
                  Privacy Policy
                </a>
                .
                <Req />
              </span>
            </label>
            {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
          </div>
        </fieldset>

        <button type="submit" className="btn btn-primary form-submit">
          Submit application
        </button>
      </form>
    </div>
  );
}
