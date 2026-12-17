import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { PhotoGallery } from "@/components/PhotoGallery";
import {
  APPLY_PATH,
  EVENT_DATE,
  gallery,
  MEDIA_KIT_URL,
  PRESS_EMAIL,
  whyPhoto,
  heroPhoto,
  stats,
  outlets,
} from "@/lib/content";

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src={heroPhoto.src}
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
              Join journalists, podcasters and independent creators reporting on Ethereum’s role in global finance.
            </p>
          </div>
          <div className="hero-when">
            <p className="hero-date">{EVENT_DATE}</p>
            <p className="hero-place">Javits Center, New York</p>
          </div>
          <div className="hero-cta">
            {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
            <a className="btn btn-primary" href={APPLY_PATH}>
              Apply for a media pass
            </a>
            <a className="kit-link" href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">View media kit ↗</a>
          </div>
        </div>
      </section>

      <nav className="press-nav" aria-label="Jump to section">
        <div className="container">
          <a href="#overview">Overview</a>
          <a href="#how-to-apply">Media passes</a>
          <a href="#outlets">Past coverage</a>
          <a href="#media-kit">Media kit</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="press-block" id="overview">
        <div className="container">
          <div className="press-split">
            <h2>Stories to follow at ETHConf</h2>
            <p>How are banks using stablecoins for payments? What changes when funds trade onchain?
              At ETHConf, hear directly from the people building these markets and the regulators shaping the rules.</p>
          </div>
          <dl className="press-stats">
            {stats.filter(({ label }) => ["Attendees", "Companies", "Speakers", "Countries"].includes(label)).map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="press-block press-paper" id="how-to-apply">
        <div className="container press-split">
          <Image src={whyPhoto.src} alt={whyPhoto.alt} width={whyPhoto.width} height={whyPhoto.height}
            sizes="(min-width: 800px) 50vw, 100vw" className="press-photo" />
          <div className="press-copy">
            <h2>Media passes</h2>
            <p>Staff and freelance journalists, podcasters, newsletter writers and video creators who regularly report on Ethereum can apply for a media pass.</p>
            <p>Send one application per outlet or channel. Include links to 3–5 pieces published in the past year and tell us what you plan to cover.</p>
            <p>We typically email decisions within 2–4 weeks.</p>
            <a className="btn btn-primary" href={APPLY_PATH}>Apply for a media pass</a>
          </div>
        </div>
      </section>

      <section className="press-block" id="outlets">
        <div className="container">
          <h2>Past coverage</h2>
          <ul className="press-outlets">
            {outlets.map(({ name, logo }) => (
              <li key={name}>
                <Image src={`/logos/coverage/${logo}`} width={48} height={48} alt="" unoptimized />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="press-block press-dark" id="media-kit">
        <div className="container">
          <div className="press-row">
            <div>
              <h2>Media kit</h2>
              <p>Find official logos, event facts, the press release and a short description of ETHConf.</p>
            </div>
            <a className="btn btn-primary" href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">View media kit ↗</a>
          </div>
          <PhotoGallery photos={gallery.slice(2, 4)} />
        </div>
      </section>

      <section className="press-block" id="faq">
        <div className="container press-split">
          <h2>Frequently asked questions</h2>
          <FaqList />
        </div>
      </section>

      <section className="press-block press-paper" id="contact">
        <div className="container press-row">
          <div>
            <h2>Press inquiries</h2>
            <p>For interview requests, application questions or additional photos, email <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.</p>
          </div>
          <a className="btn btn-primary" href={APPLY_PATH}>Apply for a media pass</a>
        </div>
      </section>
    </main>
  );
}
