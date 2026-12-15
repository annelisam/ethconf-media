import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { PhotoGallery } from "@/components/PhotoGallery";
import {
  EVENT_CITY,
  EVENT_DATE,
  gallery,
  heroPhoto,
  pastSpeakers,
  PRESS_EMAIL,
  reasons,
  rules,
  stats,
  steps,
  TAGLINE,
  themeGroups,
  whyPhoto,
  outlets,
} from "@/lib/content";

const placeholders = [1, 2, 3, 4, 5, 6];

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div>
            <p className="kicker">For media and press</p>
            <h1 id="hero-title">
              Cover
              <br />
              ETHConf
            </h1>
            <p className="hero-tagline">{TAGLINE}</p>
            <p className="lede">
              Accreditation for journalists and creators covering ETHConf, {EVENT_DATE}, at the Javits Center
              in New York City. 150+ speakers.
            </p>
            <ul className="fact-row">
              <li>{EVENT_DATE}</li>
              <li>{EVENT_CITY}</li>
              <li>150+ speakers</li>
            </ul>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/apply">
                Apply for credentials
              </a>
              <a className="btn btn-ghost" href={`mailto:${PRESS_EMAIL}`}>
                Email {PRESS_EMAIL}
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              priority
              sizes="(max-width: 960px) 100vw, 40vw"
            />
            <figcaption>{heroPhoto.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-light" id="why">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Why cover</p>
            <h2>Why cover ETHConf</h2>
            <p className="lede">
              ETHConf is a two-day Ethereum conference produced by ETHGlobal. It is the world&apos;s largest
              institutional Ethereum event, held at the Javits Center in New York City.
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
              <p className="lede">
                The schedule is coming soon. These theme groups are published on ethconf.com. The 2027 speaker
                lineup is to be announced.
              </p>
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
              <h2>A selection of past speakers</h2>
              <p className="lede">
                Past speakers include the people below. The 2027 speaker lineup is to be announced.
              </p>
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
          <h2 id="outlets-title">Outlets that covered ETHConf 2026</h2>
          <p className="lede">
            Names only. Headlines, dates, and links are not published on this page.
          </p>
          <ul className="outlet-names">
            {outlets.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light" id="coverage">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Coverage</p>
            <h2>Coverage wall</h2>
            <p className="lede">
              A verified coverage wall will replace these cards. Nothing below is an article.
            </p>
          </div>
          <div className="coverage-grid">
            {placeholders.map((slot) => (
              <article key={slot} className="placeholder-card" aria-label={`Placeholder ${slot}`}>
                <p className="slot">0{slot}</p>
                <div>
                  <p className="placeholder-label">Placeholder: coverage coming soon</p>
                  <p className="placeholder-note">No headline, date, or link is published yet.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-ink" id="credentials">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Press credentials</p>
            <h2>How accreditation works</h2>
            <p className="lede">
              Media accreditation is granted to outlets. The primary journalist or creator from the outlet
              should submit the application. Once accredited, you&apos;ll be able to share ticket codes with
              your colleagues covering the event.
            </p>
          </div>
          <div className="eligibility">
            <article>
              <h3>Traditional Media</h3>
              <p>
                Staff or freelance journalist covering for an established outlet (newspaper, magazine, wire,
                TV, radio).
              </p>
            </article>
            <article>
              <h3>New Media</h3>
              <p>
                Independent creator, podcaster, video host, or newsletter writer covering the Ethereum
                ecosystem.
              </p>
            </article>
          </div>
          <ul className="rule-list">
            {rules.map((rule) => (
              <li key={rule.title}>
                <strong>{rule.title}</strong>
                <p>{rule.body}</p>
              </li>
            ))}
          </ul>
          <div className="step-grid">
            {steps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <p className="note">Review typically takes 2-4 weeks. You will be notified by email with a decision.</p>
          <div className="section-actions">
            <a className="btn btn-primary" href="/apply">
              Apply for credentials
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light" id="media-kit">
        <div className="container">
          <p className="kicker">Media kit</p>
          <h2>Press kit</h2>
          <div className="kit-card">
            <h3>Placeholder: press kit coming soon</h3>
            <p>A one-page press kit is not available on this page yet. The file has not been published.</p>
            <button type="button" className="btn btn-primary" disabled>
              Download press kit
            </button>
          </div>
        </div>
      </section>

      <section className="section section-light" id="gallery">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Photographs</p>
            <h2>ETHConf, in the room</h2>
            <p className="lede">
              Photographs from ETHConf at the Javits Center, 2026. People are not identified in these
              captions.
            </p>
          </div>
          <PhotoGallery photos={gallery} />
        </div>
      </section>

      <section className="section section-light" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="kicker">FAQ</p>
            <h2>Questions from the press desk</h2>
            <p className="lede">
              Answers below use published ETHConf facts. Where a fact has not been published, the answer is
              marked as a placeholder.
            </p>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="section section-light" id="contact">
        <div className="container">
          <p className="kicker">Press desk</p>
          <h2>Contact</h2>
          <p className="lede">Accreditation questions go to the press desk.</p>
          <a className="contact-email" href={`mailto:${PRESS_EMAIL}`}>
            {PRESS_EMAIL}
          </a>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="apply-cta">
        <div className="container">
          <p className="kicker">Apply</p>
          <h2 id="apply-cta">Apply for media accreditation</h2>
          <p className="lede">
            The primary journalist or creator submits one application for the outlet.
          </p>
          <a className="btn btn-primary" href="/apply">
            Apply for credentials
          </a>
        </div>
      </section>
    </main>
  );
}
