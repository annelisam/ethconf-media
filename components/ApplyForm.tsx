"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import {
  cities,
  coverageFormats,
  mainPlatforms,
  MEDIA_KIT_URL,
  outletTypes,
  PRESS_EMAIL,
} from "@/lib/content";
import {
  emptyApplication,
  firstInvalidStep,
  STEP_FIELDS,
  validateApplication,
  validateStep,
  type ApplicationInput,
  type FieldErrors,
} from "@/lib/validate";

const STEPS = [
  { label: "Outlet", title: "Your outlet" },
  { label: "About you", title: "About you" },
  { label: "Coverage", title: "Coverage and submit" },
] as const;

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
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [railOpen, setRailOpen] = useState(false);
  const [extrasOpen, setExtrasOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    const key = pendingFocus.current;
    if (!key) return;
    pendingFocus.current = null;
    const field = document.getElementById(`field-${key}`);
    const focusable = field?.querySelector<HTMLElement>("input, textarea, select, button");
    focusable?.focus();
    field?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [step, errors]);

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

  function revealErrors(nextErrors: FieldErrors, nextStep = step) {
    setErrors(nextErrors);
    const first = (STEP_FIELDS[nextStep] ?? []).find((key) => nextErrors[key]);
    if (first) pendingFocus.current = first;
  }

  function goTo(index: number) {
    if (index < 0 || index > furthest || index === step) return;
    setStep(index);
    setErrors({});
    requestAnimationFrame(() => stepTitleRef.current?.focus());
  }

  function back() {
    goTo(step - 1);
  }

  function continueStep() {
    const nextErrors = validateStep(step, values);
    if (Object.keys(nextErrors).length > 0) {
      revealErrors(nextErrors);
      return;
    }
    const next = Math.min(step + 1, STEPS.length - 1);
    setErrors({});
    setStep(next);
    setFurthest((current) => Math.max(current, next));
    requestAnimationFrame(() => stepTitleRef.current?.focus());
  }

  function finish() {
    const nextErrors = validateApplication(values);
    const invalid = firstInvalidStep(values);
    if (invalid !== null) {
      setStep(invalid);
      setFurthest((current) => Math.max(current, invalid));
      revealErrors(nextErrors, invalid);
      return;
    }
    setSubmitted(true);
    requestAnimationFrame(() => successRef.current?.focus());
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < STEPS.length - 1) continueStep();
    else finish();
  }

  const stepKeys = STEP_FIELDS[step] ?? [];
  const errorKeys = stepKeys.filter((key) => errors[key]);

  return (
    <div className="apply-layout">
      <aside className={railOpen ? "apply-rail is-open" : "apply-rail"}>
        <button
          type="button"
          className="rail-toggle"
          aria-expanded={railOpen}
          onClick={() => setRailOpen((open) => !open)}
        >
          Before you apply
          <span aria-hidden="true">{railOpen ? "–" : "+"}</span>
        </button>
        <div className="rail-body">
          <h2>Before you apply</h2>
          <ul>
            <li>Submit one application for your outlet or channel with links to 3–5 recent pieces.</li>
            <li>Our team reviews applications and follows up by email (typically 2–4 weeks).</li>
            <li>Approved media attendees receive their media pass details and next steps by email.</li>
          </ul>
          <p>
            <a href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
              ETHConf Media Kit
            </a>
          </p>
          <p>
            <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>
          </p>
        </div>
      </aside>

      {submitted ? (
        <div className="form-card wizard success" role="status">
          <h2 ref={successRef} tabIndex={-1}>
            Thanks, your application is in
          </h2>
          <p>
            We&apos;ve received your application for a media pass at ETHConf. Our team reviews applications and
            follows up by email, typically within 2–4 weeks.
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
      ) : (
        <div className="form-card wizard">
          <ol className="wizard-steps">
            {STEPS.map((item, index) => {
              const current = index === step;
              const done = index <= furthest && !current;
              const className = current ? "is-current" : done ? "is-done" : undefined;
              return (
                <li key={item.label} className={className}>
                  <button
                    type="button"
                    aria-current={current ? "step" : undefined}
                    disabled={index > furthest}
                    onClick={() => goTo(index)}
                  >
                    {index + 1}. {item.label}
                  </button>
                </li>
              );
            })}
          </ol>

          <form ref={formRef} onSubmit={onSubmit} noValidate>
            <h2 ref={stepTitleRef} tabIndex={-1}>
              {STEPS[step].title}
            </h2>

            {errorKeys.length > 0 ? (
              <div className="form-error-summary" role="alert">
                <p>This step needs a few details before you can continue.</p>
                <ul>
                  {errorKeys.map((key) => (
                    <li key={key}>
                      <a href={`#field-${key}`}>{errors[key]}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {step === 0 ? (
              <>
                <fieldset
                  className={errors.mediaType ? "choice-set has-error" : "choice-set"}
                  id="field-mediaType"
                >
                  <legend>
                    How are you covering ETHConf?
                    <Req />
                  </legend>
                  <div className="choices">
                    <label className={values.mediaType === "traditional" ? "choice is-selected" : "choice"}>
                      <input
                        type="radio"
                        name="mediaType"
                        value="traditional"
                        checked={values.mediaType === "traditional"}
                        onChange={() => update("mediaType", "traditional")}
                        required
                      />
                      <span>
                        <strong>Traditional Media</strong>
                        Staff or freelance journalist at an established outlet.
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
                        Independent creator, podcaster, video host, or newsletter writer.
                      </span>
                    </label>
                  </div>
                  {errors.mediaType ? <p className="field-error">{errors.mediaType}</p> : null}
                </fieldset>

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
                  <div className="fields two">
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
                        aria-describedby={errors.website ? "website-error" : undefined}
                        onChange={(event) => update("website", event.target.value)}
                      />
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
                </div>
              </>
            ) : null}

            {step === 1 ? (
              <div className="fields">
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
                <div className="fields two">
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
                  <div className={errors.title ? "field has-error" : "field"} id="field-title">
                    <label htmlFor="title">
                      Role / title
                      <Req />
                    </label>
                    <input
                      id="title"
                      name="title"
                      autoComplete="organization-title"
                      placeholder="Reporter, Host, Editor"
                      required
                      value={values.title}
                      aria-invalid={errors.title ? true : undefined}
                      onChange={(event) => update("title", event.target.value)}
                    />
                    {errors.title ? <p className="field-error">{errors.title}</p> : null}
                  </div>
                </div>
                <div className="fields two">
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
                </div>
                <div className="field" id="field-xHandle">
                  <label htmlFor="xHandle">X handle (optional)</label>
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
            ) : null}

            {step === 2 ? (
              <div className="fields">
                <div className={errors.coverageLinks ? "field has-error" : "field"} id="field-coverageLinks">
                  <label htmlFor="coverageLinks">
                    Recent coverage links
                    <Req />
                  </label>
                  <textarea
                    id="coverageLinks"
                    className="short"
                    name="coverageLinks"
                    required
                    rows={4}
                    placeholder="One URL per line"
                    value={values.coverageLinks}
                    aria-invalid={errors.coverageLinks ? true : undefined}
                    aria-describedby={errors.coverageLinks ? "links-help links-error" : "links-help"}
                    onChange={(event) => update("coverageLinks", event.target.value)}
                  />
                  <p className="help" id="links-help">
                    Paste 3–5 pieces from the last 12 months, one URL per line.
                  </p>
                  {errors.coverageLinks ? (
                    <p className="field-error" id="links-error">
                      {errors.coverageLinks}
                    </p>
                  ) : null}
                </div>
                <div className={errors.coverageFormats ? "field has-error" : "field"} id="field-coverageFormats">
                  <p className="check-label" id="formats-label">
                    Coverage formats
                    <Req />
                  </p>
                  <div className="pills" role="group" aria-labelledby="formats-label">
                    {coverageFormats.map((format) => {
                      const on = values.coverageFormats.includes(format);
                      return (
                        <label className={on ? "pill is-on" : "pill"} key={format}>
                          <input
                            type="checkbox"
                            name="coverageFormats"
                            value={format}
                            checked={on}
                            onChange={() => toggleFormat(format)}
                          />
                          <span>{format}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.coverageFormats ? <p className="field-error">{errors.coverageFormats}</p> : null}
                </div>
                <div className="fields two">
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
                      placeholder="Monthly readers, subscribers, or followers"
                      value={values.reach}
                      aria-invalid={errors.reach ? true : undefined}
                      onChange={(event) => update("reach", event.target.value)}
                    />
                    {errors.reach ? <p className="field-error">{errors.reach}</p> : null}
                  </div>
                </div>
                <div className={errors.plan ? "field has-error" : "field"} id="field-plan">
                  <label htmlFor="plan">
                    What do you plan to cover at ETHConf?
                    <Req />
                  </label>
                  <textarea
                    id="plan"
                    className="short"
                    name="plan"
                    required
                    rows={3}
                    value={values.plan}
                    aria-invalid={errors.plan ? true : undefined}
                    onChange={(event) => update("plan", event.target.value)}
                  />
                  {errors.plan ? <p className="field-error">{errors.plan}</p> : null}
                </div>
                <div className="extras">
                  <button
                    type="button"
                    className="extras-toggle"
                    aria-expanded={extrasOpen}
                    aria-controls="optional-coverage"
                    onClick={() => setExtrasOpen((open) => !open)}
                  >
                    Previous event coverage and on-site equipment needs
                    <span aria-hidden="true">{extrasOpen ? "–" : "+"}</span>
                  </button>
                  {extrasOpen ? (
                    <div className="extras-body fields" id="optional-coverage">
                      <div className="field" id="field-previous">
                        <label htmlFor="previous">Previous crypto or Ethereum event coverage</label>
                        <textarea
                          id="previous"
                          className="short"
                          name="previous"
                          rows={3}
                          value={values.previous}
                          onChange={(event) => update("previous", event.target.value)}
                        />
                      </div>
                      <div className="field" id="field-equipment">
                        <label htmlFor="equipment">Equipment or on-site needs</label>
                        <textarea
                          id="equipment"
                          className="short"
                          name="equipment"
                          rows={3}
                          value={values.equipment}
                          onChange={(event) => update("equipment", event.target.value)}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
                <div className={errors.editorial ? "field has-error" : "field"} id="field-editorial">
                  <label className="check">
                    <input
                      type="checkbox"
                      name="editorial"
                      checked={values.editorial}
                      required
                      aria-invalid={errors.editorial ? true : undefined}
                      onChange={(event) => update("editorial", event.target.checked)}
                    />
                    <span>
                      I am applying to cover ETHConf with editorial content
                      <Req />
                    </span>
                  </label>
                  {errors.editorial ? <p className="field-error">{errors.editorial}</p> : null}
                </div>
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
              </div>
            ) : null}

            <div className="wizard-nav">
              {step > 0 ? (
                <button type="button" className="btn btn-outline" onClick={back}>
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="btn btn-primary"
                onClick={step < STEPS.length - 1 ? continueStep : finish}
              >
                {step < STEPS.length - 1 ? "Continue" : "Submit application"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
