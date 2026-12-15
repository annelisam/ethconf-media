"use client";

import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { cities, LIVE_APPLICATION, PRESS_EMAIL } from "@/lib/content";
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

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateApplication(values);
    setErrors(nextErrors);
    const first = FIELD_ORDER.find((key) => nextErrors[key]);
    if (first) {
      const field = document.getElementById(`field-${first}`);
      const focusable = field?.querySelector<HTMLElement>("input, textarea, button");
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
        <p className="kicker">Mockup</p>
        <h2 ref={successRef} tabIndex={-1}>
          Nothing was submitted
        </h2>
        <p>This is a mockup. Nothing was submitted.</p>
        <p>
          No application was sent. For a real request, write to{" "}
          <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> or use the application on{" "}
          <a href={LIVE_APPLICATION}>ethconf.com</a>.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setSubmitted(false);
            setValues(emptyApplication);
            setErrors({});
          }}
        >
          Return to the form
        </button>
      </div>
    );
  }

  const errorKeys = FIELD_ORDER.filter((key) => errors[key]);

  return (
    <div className="form-card">
      <div className="rules-box">
        <h2>Media accreditation rules</h2>
        <ul>
          <li>
            <strong>Active coverage.</strong> Accreditation is reserved for journalists and creators
            actively covering the Ethereum ecosystem.
          </li>
          <li>
            <strong>One pass per person.</strong> Passes are non-transferable and tied to the applicant.
          </li>
          <li>
            <strong>No paid promotion.</strong> Accreditation is for editorial coverage, not sponsored or
            paid content.
          </li>
          <li>
            <strong>Embargoes.</strong> Any embargoed announcements shared on-site must be respected until
            the stated release time.
          </li>
        </ul>
        <p className="help">Review typically takes 2-4 weeks. You will be notified by email with a decision.</p>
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
          <legend>How are you covering ETHConf?</legend>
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
            Applications are accredited at the outlet level. Once your outlet is accepted, you can distribute
            seats to colleagues covering the event.
          </p>
          <div className="fields">
            <div className="field" id="field-outletName">
              <label htmlFor="outletName">Outlet name</label>
              <input
                id="outletName"
                name="outletName"
                value={values.outletName}
                placeholder="Your outlet name"
                autoComplete="organization"
                onChange={(event) => update("outletName", event.target.value)}
              />
            </div>
            <div className={errors.website ? "field has-error" : "field"} id="field-website">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                inputMode="url"
                value={values.website}
                placeholder="https://your-outlet.com"
                autoComplete="url"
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
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Applicant information</legend>
          <div className={errors.primaryApplicant ? "field has-error" : "field"} id="field-primaryApplicant">
            <label className="check">
              <input
                type="checkbox"
                name="primaryApplicant"
                checked={values.primaryApplicant}
                aria-invalid={errors.primaryApplicant ? true : undefined}
                onChange={(event) => update("primaryApplicant", event.target.checked)}
              />
              <span>Yes, I am the primary applicant</span>
            </label>
            {errors.primaryApplicant ? <p className="field-error">{errors.primaryApplicant}</p> : null}
          </div>
          <div className="fields" style={{ marginTop: "0.95rem" }}>
            <div className={errors.email ? "field has-error" : "field"} id="field-email">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby="email-help"
                onChange={(event) => update("email", event.target.value)}
              />
              <p className="help" id="email-help">
                On the live application this field is filled from your ETHGlobal account. This mockup leaves it
                blank.
              </p>
              {errors.email ? <p className="field-error">{errors.email}</p> : null}
            </div>
            <div className="fields two">
              <div className="field" id="field-firstName">
                <label htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(event) => update("firstName", event.target.value)}
                />
              </div>
              <div className="field" id="field-lastName">
                <label htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(event) => update("lastName", event.target.value)}
                />
              </div>
            </div>
            <div className="field" id="field-title">
              <label htmlFor="title">Title / role</label>
              <input
                id="title"
                name="title"
                autoComplete="organization-title"
                placeholder="Senior Reporter, Host, Editor, etc."
                value={values.title}
                onChange={(event) => update("title", event.target.value)}
              />
            </div>
            <div className="field" id="field-city">
              <label htmlFor="city">Current city</label>
              <input
                id="city"
                name="city"
                list="cities"
                placeholder="Search for a city..."
                autoComplete="address-level2"
                value={values.city}
                onChange={(event) => update("city", event.target.value)}
              />
              <datalist id="cities">
                {cities.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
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
              <label htmlFor="linkedin">LinkedIn</label>
              <input
                id="linkedin"
                name="linkedin"
                inputMode="url"
                placeholder="https://linkedin.com/in/you"
                autoComplete="url"
                value={values.linkedin}
                aria-invalid={errors.linkedin ? true : undefined}
                onChange={(event) => update("linkedin", event.target.value)}
              />
              {errors.linkedin ? <p className="field-error">{errors.linkedin}</p> : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Coverage details</legend>
          <div className="fields">
            <div className={errors.coverageLinks ? "field has-error" : "field"} id="field-coverageLinks">
              <label htmlFor="coverageLinks">
                Recent coverage links
                <span className="req" aria-hidden="true">*</span>
                <span className="sr-only">required</span>
              </label>
              <textarea
                id="coverageLinks"
                name="coverageLinks"
                required
                value={values.coverageLinks}
                aria-invalid={errors.coverageLinks ? true : undefined}
                aria-describedby={errors.coverageLinks ? "links-help links-error" : "links-help"}
                onChange={(event) => update("coverageLinks", event.target.value)}
              />
              <p className="help" id="links-help">
                Paste links to 3-5 pieces you have published in the last 12 months. One URL per line.
              </p>
              {errors.coverageLinks ? (
                <p className="field-error" id="links-error">
                  {errors.coverageLinks}
                </p>
              ) : null}
            </div>
            <div className={errors.plan ? "field has-error" : "field"} id="field-plan">
              <label htmlFor="plan">
                What do you plan to cover at the event?
                <span className="req" aria-hidden="true">*</span>
                <span className="sr-only">required</span>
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
                Angles, topics, people you hope to interview. A few sentences is plenty.
              </p>
              {errors.plan ? (
                <p className="field-error" id="plan-error">
                  {errors.plan}
                </p>
              ) : null}
            </div>
            <div className="field" id="field-reach">
              <label htmlFor="reach">Audience reach</label>
              <textarea
                id="reach"
                name="reach"
                value={values.reach}
                aria-describedby="reach-help"
                onChange={(event) => update("reach", event.target.value)}
              />
              <p className="help" id="reach-help">
                Monthly circulation, podcast downloads, newsletter subscribers, or social following: whatever
                best describes your reach.
              </p>
            </div>
            <div className="field" id="field-previous">
              <label htmlFor="previous">Previous crypto / Ethereum event coverage</label>
              <textarea
                id="previous"
                name="previous"
                value={values.previous}
                aria-describedby="previous-help"
                onChange={(event) => update("previous", event.target.value)}
              />
              <p className="help" id="previous-help">
                Have you covered ETHGlobal events or other crypto conferences before? Share links if so.
              </p>
            </div>
            <div className="field" id="field-equipment">
              <label htmlFor="equipment">Equipment or special access needs</label>
              <textarea
                id="equipment"
                name="equipment"
                value={values.equipment}
                aria-describedby="equipment-help"
                onChange={(event) => update("equipment", event.target.value)}
              />
              <p className="help" id="equipment-help">
                Camera crew, podcast booth, interview space, livestream rights: anything we should plan for.
              </p>
            </div>
          </div>
        </fieldset>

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
            </span>
          </label>
          {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
        </div>

        <button type="submit" className="btn btn-primary form-submit">
          Submit application
        </button>
      </form>
    </div>
  );
}
