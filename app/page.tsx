import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { PhotoGallery } from "@/components/PhotoGallery";
import {
  APPLY_PATH,
  EVENT_CITY,
  EVENT_DATE,
  gallery,
  MEDIA_KIT_URL,
  pastSpeakers,
  PRESS_EMAIL,
  reasons,
  receives,
  rules,
  stats,
  steps,
  TAGLINE,
  themeGroups,
  whyPhoto,
  outlets,
} from "@/lib/content";

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Media accreditation</p>
            <h1 id="hero-title">Cover ETHConf</h1>
            <p className="hero-tagline">{TAGLINE}</p>
            <p className="lede">
              Media accreditation for journalists, editors, podcasters, newsletter writers and creators covering
              ETHConf, {EVENT_DATE} at the Javits Center in New York City.
            </p>
          </div>
          <div className="hero-when">
            <p className="hero-date">{EVENT_DATE}</p>
            <p className="hero-place">{EVENT_CITY}</p>
          </div>
          <div className="hero-cta">
            {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
            <a className="btn btn-primary" href={APPLY_PATH}>
              Apply for media accreditation
            </a>
            <p className="hero-contact">
              Questions? Email <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" id="why">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Why cover</p>
            <h2>Why cover ETHConf</h2>
            <p className="lede">
              ETHConf brings together the institutions, investors, policymakers and builders shaping onchain
              finance for two days at the Javits Center.
            </p>
          </div>
          <div className="stat-grid">
            {stats.map((stat) => (
              <article key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
          <div className="reason-grid">
            {reasons.map((reason) => (
              <article key={reason.number}>
                <span>{reason.number}</span>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </article>
            ))}
          </div>
          <div className="split">
            <div>
              <p className="kicker">Themes</p>
              <h2>What the program covers</h2>
              <p className="lede">The 2027 speaker lineup and schedule will be announced.</p>
            </div>
            <figure className="frame">
              <Image
                src={whyPhoto.src}
                alt={whyPhoto.alt}
                width={whyPhoto.width}
                height={whyPhoto.height}
                sizes="(max-width: 960px) 100vw, 40vw"
              />
              <figcaption>{whyPhoto.caption}</figcaption>
            </figure>
          </div>
          <div className="theme-grid">
            {themeGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="split">
            <div>
              <p className="kicker">Past speakers</p>
              <h2>Past speakers on the ETHConf stage</h2>
              <p className="lede">The 2027 speaker lineup is to be announced.</p>
            </div>
            <div className="speaker-list">
              {pastSpeakers.map((speaker) => (
                <div key={speaker.name}>
                  <strong>{speaker.name}</strong>
                  <span>{speaker.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-yellow" id="outlets" aria-labelledby="outlets-title">
        <div className="container">
          <p className="kicker">Past coverage</p>
          <h2 id="outlets-title">Outlets that covered ETHConf</h2>
          <ul className="outlet-names">
            {outlets.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-ink" id="credentials">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Media accreditation</p>
            <h2>Who can apply</h2>
            <p className="lede">
              Media accreditation is open to journalists, editors, podcasters, newsletter writers and creators
              who cover Ethereum, onchain finance, fintech and policy. Accreditation is granted to outlets, so
              the primary journalist or creator from the outlet submits the application.
            </p>
          </div>
          <div className="eligibility">
            <article>
              <h3>Traditional Media</h3>
              <p>
                Staff or freelance journalist covering for an established outlet (newspaper, magazine, wire, TV,
                radio).
              </p>
            </article>
            <article>
              <h3>New Media</h3>
              <p>
                Independent creator, podcaster, video host, or newsletter writer covering the Ethereum ecosystem.
              </p>
            </article>
          </div>
          <h3 className="block-title">What accredited media receive</h3>
          <ul className="benefit-list">
            {receives.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>
              Interview requests handled by our press team at{" "}
              <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>
            </li>
          </ul>
          <h3 className="block-title">Accreditation guidelines</h3>
          <ul className="rule-list">
            {rules.map((rule) => (
              <li key={rule.title}>
                <strong>{rule.title}</strong>
                <p>{rule.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="block-title">How to apply</h3>
          <div className="step-grid">
            {steps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <div className="section-actions">
            {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
            <a className="btn btn-primary" href={APPLY_PATH}>
              Apply for media accreditation
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light" id="media-kit">
        <div className="container">
          <p className="kicker">Media kit</p>
          <h2>Media kit and photos</h2>
          <div className="kit-card">
            <p>Event facts, the press release, ready-to-use copy, logos and photos for covering ETHConf.</p>
            <a className="btn btn-outline" href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
              View media kit
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light" id="gallery">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Photos</p>
            <h2>Inside ETHConf</h2>
          </div>
          <PhotoGallery photos={gallery} />
        </div>
      </section>

      <section className="section section-light" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="kicker">FAQ</p>
            <h2>Media FAQ</h2>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="section section-light" id="contact">
        <div className="container">
          <p className="kicker">Press contact</p>
          <h2>Press contact</h2>
          <p className="lede">Questions about media accreditation, interviews or assets go to our press team.</p>
          <a className="contact-email" href={`mailto:${PRESS_EMAIL}`}>
            {PRESS_EMAIL}
          </a>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="apply-cta">
        <div className="container">
          <h2 id="apply-cta">Apply for media accreditation</h2>
          <p className="lede">Cover ETHConf on {EVENT_DATE} at the Javits Center in New York City.</p>
          {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
          <a className="btn btn-primary" href={APPLY_PATH}>
            Apply for media accreditation
          </a>
        </div>
      </section>
    </main>
  );
}
