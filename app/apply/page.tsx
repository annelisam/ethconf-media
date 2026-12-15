import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "Media application",
  description:
    "Mock application for ETHConf media accreditation. Submitting this form does not send an application.",
};

export default function ApplyPage() {
  return (
    <main id="content">
      <header className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <p className="kicker">For media and press</p>
          <h1>Media application</h1>
          <p className="lede">
            Media accreditation is granted to outlets. The primary journalist or creator from the outlet
            should submit the application. Once accredited, you&apos;ll be able to share ticket codes with
            your colleagues covering the event.
          </p>
          <p className="mock-note">This is a mockup. Submitting the form does not send an application.</p>
        </div>
      </header>
      <div className="form-wrap">
        <ApplyForm />
      </div>
    </main>
  );
}
