import { PRESS_EMAIL, socials } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <img className="footer-logo" src="/logos/ethconf-logo.svg" alt="" width={154} height={56} />
        <div className="footer-grid">
          <div>
            <h2>Press</h2>
            <a href="mailto:media@ethglobal.com">{PRESS_EMAIL}</a>
            <a href="/apply">Apply for credentials</a>
            <a href="/#media-kit">Press kit</a>
            <a href="/#faq">FAQ</a>
          </div>
          <div>
            <h2>Event</h2>
            <a href="https://ethconf.com">ethconf.com</a>
            <a href="https://ethconf.com/speakers">Speakers</a>
            <a href="https://ethconf.com/tickets">Tickets</a>
          </div>
          <div>
            <h2>More</h2>
            <a href="/#contact">Contact</a>
            <a href="https://ethglobal.com/privacy">Privacy</a>
            <a href="https://ethglobal.com/rules">Code of conduct</a>
          </div>
        </div>
        <div className="footer-base">
          <p>© 2026 ETHGlobal. All rights reserved.</p>
          <ul className="socials">
            {socials.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
