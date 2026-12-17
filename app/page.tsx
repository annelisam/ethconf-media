import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { PhotoGallery } from "@/components/PhotoGallery";
import {
  APPLY_PATH,
  EVENT_DATE,
  gallery,
  MEDIA_KIT_URL,
  PRESS_EMAIL,
  rules,
  steps,
  outlets,
} from "@/lib/content";

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src="/photos/main-hall.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-bleed"
          />
          <div className="hero-scrim hero-scrim-top" />
          <div className="hero-scrim hero-scrim-rise" />
          <div className="hero-scrim hero-scrim-side" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Press & media</p>
            <h1 id="hero-title">Exclusive access to the world's largest institutional Ethereum event</h1>
            <p className="hero-subhead">
              Join the journalists, podcasters, creators, and media partners covering ETHConf in New York City.
            </p>
          </div>
          <div className="hero-when">
            <p className="hero-date">{EVENT_DATE}</p>
            <p className="hero-place">Javits Center, New York</p>
          </div>
          <div className="hero-cta">
            {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
            <a className="btn btn-primary" href={APPLY_PATH}>
              Apply as media
            </a>
            <p className="hero-contact">
              Questions? Email <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" id="how-to-apply">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Media attendees</p>
            <h2>Who can apply</h2>
            <p className="lede">
              Journalists, podcasters, creators, and media partners covering ETHConf.
            </p>
          </div>
          <div className="eligibility ruled">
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
          <h2 className="later-heading">How it works</h2>
          <div className="step-grid ruled">
            {steps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <h3 className="block-title">Guidelines</h3>
          <ul className="rule-list">
            {rules.map((rule) => (
              <li key={rule.title}>
                <strong>{rule.title}</strong>
                <p>{rule.body}</p>
              </li>
            ))}
          </ul>
          <div className="section-actions">
            {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
            <a className="btn btn-primary" href={APPLY_PATH}>
              Apply as media
            </a>
          </div>
        </div>
      </section>

      <section className="section section-white" id="outlets" aria-labelledby="outlets-title">
        <div className="container">
          <p className="kicker">Past coverage</p>
          <h2 id="outlets-title">Outlets that covered ETHConf</h2>
          <ul className="outlet-names ruled">
            {outlets.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light" id="media-kit">
        <div className="container">
          <p className="kicker">Press resources</p>
          <h2>Media kit and photos</h2>
          <div className="kit-card">
            <p>Event facts, the press release, official logos, and ready-to-use copy for covering ETHConf.</p>
            <a className="btn btn-outline" href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
              View media kit
            </a>
          </div>
          <div className="gallery-block">
            <h2>Inside ETHConf</h2>
            <PhotoGallery photos={gallery} />
          </div>
        </div>
      </section>

      <section className="section section-white" id="faq">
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
          <p className="lede">Questions about your application, interviews, or assets go to our press team.</p>
          <a className="contact-email" href={`mailto:${PRESS_EMAIL}`}>
            {PRESS_EMAIL}
          </a>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="apply-cta">
        <div className="container">
          <h2 id="apply-cta">Ready to cover ETHConf?</h2>
          <p className="lede">
            {EVENT_DATE} at the Javits Center in New York City.
          </p>
          {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
          <a className="btn btn-primary" href={APPLY_PATH}>
            Apply as media
          </a>
        </div>
      </section>
    </main>
  );
}
