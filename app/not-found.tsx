import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="content" className="page-hero not-found">
      <div className="page-hero-bg" />
      <div className="container">
        <p className="kicker">Media and press</p>
        <h1>Page not found</h1>
        <p className="lede">This page is not part of the ETHConf media site.</p>
        <div className="hero-actions" style={{ marginTop: "1.5rem" }}>
          <a className="btn btn-primary" href="/">
            Back to media
          </a>
        </div>
      </div>
    </main>
  );
}
